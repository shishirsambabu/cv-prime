'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  DndContext,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useRouter } from 'next/navigation';
import { BriefcaseBusiness, CalendarDays, LinkIcon, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { JOB_URL_ERROR, isSafeJobUrl, normalizeJobUrl } from '@/lib/jobUrl';

type JobStatus = 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';
type Plan = 'free' | 'pro';

/**
 * The board as last shown, for each job list a page handed it.
 *
 * On browser Back the router can remount this board with the very same list
 * object it was first given, from before any move or delete made since.
 * router.refresh() replaces that copy, but is dropped if the user navigates
 * while it is in flight. A list read again from the server is a new object, so
 * it never matches here and always wins.
 */
const lastShown = new WeakMap<JobTrackerItem[], JobTrackerItem[]>();

const MOVE_ERROR = 'Could not move this job. Try again.';

export interface JobTrackerItem {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  applied_date: string | null;
  notes: string | null;
  job_url: string | null;
}

interface JobTrackerBoardProps {
  initialJobs: JobTrackerItem[];
  plan: Plan;
}

const columns: Array<{
  id: JobStatus;
  label: string;
  hint: string;
  accentClassName: string;
}> = [
  {
    id: 'saved',
    label: 'Saved',
    hint: 'Worth applying',
    accentClassName: 'bg-slate-400',
  },
  {
    id: 'applied',
    label: 'Applied',
    hint: 'Application sent',
    accentClassName: 'bg-cyan-500',
  },
  {
    id: 'interview',
    label: 'Interview',
    hint: 'Active process',
    accentClassName: 'bg-amber-500',
  },
  {
    id: 'offer',
    label: 'Offer',
    hint: 'Good news',
    accentClassName: 'bg-emerald-500',
  },
  {
    id: 'rejected',
    label: 'Rejected',
    hint: 'Closed loop',
    accentClassName: 'bg-rose-500',
  },
];

interface CreateJobResponse {
  job?: JobTrackerItem;
  error?: string;
  message?: string;
}

function DroppableColumn({
  id,
  children,
}: {
  id: JobStatus;
  children: ReactNode;
}): JSX.Element {
  const { isOver, setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[220px] rounded-[1.5rem] border p-3 transition ${
        isOver ? 'border-cyan-300 bg-cyan-50' : 'border-slate-200 bg-slate-50'
      }`}
    >
      {children}
    </div>
  );
}

function JobCard({
  job,
  onDelete,
  onMove,
}: {
  job: JobTrackerItem;
  onDelete(jobId: string): void;
  onMove(jobId: string, status: JobStatus): void;
}): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: job.id,
  });
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm transition ${
        isDragging ? 'opacity-70 shadow-xl' : ''
      }`}
      {...listeners}
      {...attributes}
    >
      <div className="flex items-start justify-between gap-3">
        {/* A pasted link or long name has no break point and ran out of the card. */}
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h3 className="font-display text-base font-bold text-slate-950">{job.role}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500">{job.company}</p>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-full p-1 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(job.id);
          }}
          aria-label={`Delete ${job.role} at ${job.company}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      {job.applied_date ? (
        <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" />
          {job.applied_date}
        </p>
      ) : null}
      {/* Only http(s) links are rendered: a row saved before the scheme check
          could hold any URL scheme, including javascript:. */}
      {isSafeJobUrl(job.job_url) ? (
        <a
          href={job.job_url}
          target="_blank"
          rel="noreferrer"
          className="mt-2 flex items-center gap-2 text-xs font-bold text-brand"
          onClick={(event) => event.stopPropagation()}
        >
          <LinkIcon className="h-3.5 w-3.5" />
          Job post
        </a>
      ) : null}
      {job.notes ? (
        <p className="mt-3 whitespace-pre-line rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500 [overflow-wrap:anywhere]">
          {job.notes}
        </p>
      ) : null}
      {/* Dragging is pointer-only: on a touch screen the browser claims the
          gesture for scrolling, and there is no keyboard drag. Without this
          control a phone or keyboard user could never change a job's stage. */}
      <label className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
        Stage
        <select
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700"
          value={job.status}
          aria-label={`Stage for ${job.role} at ${job.company}`}
          onPointerDown={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
          onChange={(event) => onMove(job.id, event.target.value as JobStatus)}
        >
          {columns.map((column) => (
            <option key={column.id} value={column.id}>
              {column.label}
            </option>
          ))}
        </select>
      </label>
    </article>
  );
}

export function JobTrackerBoard({ initialJobs, plan }: JobTrackerBoardProps): JSX.Element {
  const router = useRouter();
  const [jobs, setJobsState] = useState(() => lastShown.get(initialJobs) ?? initialJobs);
  const latestJobs = useRef(jobs);
  const jobList = useRef(initialJobs);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [appliedDate, setAppliedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const freeLimitReached = plan === 'free' && jobs.length >= 3;

  // A refresh hands the mounted board a new list; what is on screen is newer.
  useEffect(() => {
    jobList.current = initialJobs;
    lastShown.set(initialJobs, latestJobs.current);
  }, [initialJobs]);

  // Also reached by requests that finish after the board is gone, so that a
  // failed move or delete is rolled back in `lastShown` too.
  function setJobs(update: (current: JobTrackerItem[]) => JobTrackerItem[]): void {
    latestJobs.current = update(latestJobs.current);
    lastShown.set(jobList.current, latestJobs.current);
    setJobsState(latestJobs.current);
  }

  async function handleCreate(): Promise<void> {
    setError(null);

    // Links are usually pasted without a scheme ("www.linkedin.com/jobs/...").
    // Those used to be refused by the server with a bare "Could not add this
    // job." and no hint that the link was the problem.
    const normalizedJobUrl = normalizeJobUrl(jobUrl);
    if (normalizedJobUrl === null) {
      setError(JOB_URL_ERROR);
      return;
    }

    setCreating(true);

    try {
      const response = await fetch('/api/job-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company,
          role,
          jobUrl: normalizedJobUrl,
          appliedDate,
          notes,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as CreateJobResponse;

      if (!response.ok || !payload.job) {
        setError(
          payload.error === 'PLAN_GATE'
            ? 'Free plan users can track up to 3 jobs.'
            : payload.message ??
                (response.status === 400
                  ? 'Could not add this job. Check the company, role, link and date.'
                  : 'Could not add this job.')
        );
        return;
      }

      setJobs((current) => [payload.job as JobTrackerItem, ...current]);
      setCompany('');
      setRole('');
      setJobUrl('');
      setAppliedDate('');
      setNotes('');
      router.refresh();
    } catch {
      // A dropped connection rejects fetch() itself rather than resolving
      // with a non-ok response. Without this, `creating` stayed true
      // forever — the "Add job" button never re-enabled.
      setError('Could not reach the server. Check your connection and try again.');
    } finally {
      setCreating(false);
    }
  }

  async function handleDragEnd(event: DragEndEvent): Promise<void> {
    await moveJob(String(event.active.id), event.over?.id as JobStatus | undefined);
  }

  // Per job: the stage the server last confirmed, the newest move asked for,
  // and the tail of that job's request queue. Moves for one job are sent one
  // after another; sent in parallel, an older request could land last and
  // leave the server on a stage the user had already moved away from.
  const confirmedStatus = useRef(new Map(jobs.map((job) => [job.id, job.status])));
  const latestMove = useRef(new Map<string, number>());
  const moveQueue = useRef(new Map<string, Promise<void>>());

  async function sendMove(jobId: string, nextStatus: JobStatus, seq: number): Promise<void> {
    let ok = false;
    try {
      const response = await fetch(`/api/job-applications/${jobId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      ok = response.ok;
    } catch {
      // fetch() itself rejects on a dropped connection; same as a non-ok
      // response for our purposes.
      ok = false;
    }

    if (ok) {
      confirmedStatus.current.set(jobId, nextStatus);
    }

    // A newer move for this job is queued; it decides what the card shows.
    // Rolling back here would undo a choice the user has already made.
    if (latestMove.current.get(jobId) !== seq) {
      return;
    }

    if (ok) {
      setError((current) => (current === MOVE_ERROR ? null : current));
      // Drops the router's copies of pages that show this job's old stage.
      router.refresh();
      return;
    }

    // Roll back to what the server actually holds, or the card stays in a
    // column the server never recorded until the page reloads.
    const confirmed = confirmedStatus.current.get(jobId);
    if (confirmed) {
      setJobs((current) =>
        current.map((job) => (job.id === jobId ? { ...job, status: confirmed } : job))
      );
    }
    setError(MOVE_ERROR);
  }

  function moveJob(jobId: string, nextStatus: JobStatus | undefined): Promise<void> {
    const existingJob = jobs.find((job) => job.id === jobId);

    if (!nextStatus || !existingJob || existingJob.status === nextStatus) {
      return Promise.resolve();
    }

    if (!confirmedStatus.current.has(jobId)) {
      confirmedStatus.current.set(jobId, existingJob.status);
    }
    const seq = (latestMove.current.get(jobId) ?? 0) + 1;
    latestMove.current.set(jobId, seq);

    setJobs((current) =>
      current.map((job) => (job.id === jobId ? { ...job, status: nextStatus } : job))
    );

    const previous = moveQueue.current.get(jobId) ?? Promise.resolve();
    const next = previous.then(() => sendMove(jobId, nextStatus, seq));
    moveQueue.current.set(jobId, next);
    return next;
  }

  async function handleDelete(jobId: string): Promise<void> {
    const confirmed = window.confirm('Delete this tracked job?');
    if (!confirmed) {
      return;
    }

    const index = jobs.findIndex((job) => job.id === jobId);
    const removed = jobs[index];
    if (!removed) {
      return;
    }
    setJobs((current) => current.filter((job) => job.id !== jobId));

    try {
      const response = await fetch(`/api/job-applications/${jobId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('DELETE_FAILED');
      }
      // Also updates the job count in the page header.
      router.refresh();
    } catch {
      // Put back only this job, into the board as it is now. Restoring a
      // snapshot from before the request would also bring back any job
      // deleted (or drop any job added) while this request was in flight.
      setJobs((current) => {
        if (current.some((job) => job.id === jobId)) {
          return current;
        }
        const restored = [...current];
        restored.splice(Math.min(index, restored.length), 0, removed);
        return restored;
      });
      setError('Could not delete this job.');
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand">
              Add job
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em]">
              Track the role before the process gets messy.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Free users can track 3 jobs. Pro users get unlimited tracking.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-600">
            {plan === 'free' ? `${jobs.length}/3 jobs used` : 'Unlimited jobs'}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr_1fr_160px]">
          <div>
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              className="mt-2"
              maxLength={120}
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Acme"
            />
          </div>
          <div>
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              className="mt-2"
              maxLength={120}
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="Product manager"
            />
          </div>
          <div>
            <Label htmlFor="job-url">Job URL</Label>
            <Input
              id="job-url"
              className="mt-2"
              value={jobUrl}
              onChange={(event) => setJobUrl(event.target.value)}
              placeholder="https://..."
              inputMode="url"
              autoCapitalize="none"
            />
          </div>
          <div>
            <Label htmlFor="applied-date">Date</Label>
            <Input
              id="applied-date"
              type="date"
              className="mt-2"
              value={appliedDate}
              onChange={(event) => setAppliedDate(event.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              className="mt-2 min-h-[96px]"
              // Same limits as /api/job-applications, so a long paste is
              // capped here instead of refused after "Add job".
              maxLength={1000}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Recruiter name, follow-up date, interview prep notes..."
            />
          </div>
          <Button
            type="button"
            onClick={handleCreate}
            disabled={creating || freeLimitReached || !company.trim() || !role.trim()}
          >
            <Plus className="mr-2 h-4 w-4" />
            {creating ? 'Adding...' : 'Add job'}
          </Button>
        </div>
        {freeLimitReached ? (
          <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-800">
            You have reached the free tracker limit. Upgrade to track more roles.
          </p>
        ) : null}
        {error ? (
          <p className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-700">
            {error}
          </p>
        ) : null}
      </section>

      {/* Explicit id: dnd-kit otherwise numbers its aria-describedby node from
          a module-level counter that restarts on the client, producing a React
          hydration mismatch on this server-rendered board. */}
      <DndContext id="job-tracker-board" sensors={sensors} onDragEnd={handleDragEnd}>
        <section className="grid gap-4 xl:grid-cols-5">
          {columns.map((column) => {
            const columnJobs = jobs.filter((job) => job.status === column.id);

            return (
              <div key={column.id} className="space-y-3">
                <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-950">
                        {column.label}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-slate-500">{column.hint}</p>
                    </div>
                    <span className={`h-3 w-3 rounded-full ${column.accentClassName}`} />
                  </div>
                </div>
                <DroppableColumn id={column.id}>
                  <div className="space-y-3">
                    {columnJobs.length > 0 ? (
                      columnJobs.map((job) => (
                        <JobCard key={job.id} job={job} onDelete={handleDelete} onMove={(id, status) => void moveJob(id, status)} />
                      ))
                    ) : (
                      <div className="flex min-h-[120px] flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-slate-300 bg-white/70 p-4 text-center">
                        <BriefcaseBusiness className="h-6 w-6 text-slate-300" />
                        <p className="mt-2 text-xs font-semibold text-slate-400">
                          Drop jobs here
                        </p>
                      </div>
                    )}
                  </div>
                </DroppableColumn>
              </div>
            );
          })}
        </section>
      </DndContext>
    </div>
  );
}
