'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createZodResolver } from '@/lib/createZodResolver';
import { pasteLineListAsCsv } from '@/lib/pasteAsList';
import { useCVStore } from '@/store/cvStore';
import type { CVSkills } from '@/types/cv.types';

const skillsSchema = z.object({
  technical: z.string(),
  soft: z.string(),
  languages: z.string(),
});

interface SkillsFormValues {
  technical: string;
  soft: string;
  languages: string;
}

function toCsv(values: string[]): string {
  return values.join(', ');
}

function fromCsv(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function SkillsSection(): JSX.Element {
  const skills = useCVStore((state) => state.data.skills);
  const setData = useCVStore((state) => state.setData);
  const form = useForm<SkillsFormValues>({
    resolver: createZodResolver(skillsSchema),
    defaultValues: {
      technical: toCsv(skills.technical),
      soft: toCsv(skills.soft),
      languages: toCsv(skills.languages),
    },
    mode: 'onChange',
  });

  // Guards store<->form sync so a user edit echoing back through the store
  // never triggers form.reset() mid-type (which re-joined the trimmed CSV and
  // blocked typing a trailing comma or space).
  const lastSyncedRef = useRef<string>(JSON.stringify(skills));

  useEffect(() => {
    const incoming = JSON.stringify(skills);
    if (incoming === lastSyncedRef.current) {
      return;
    }
    lastSyncedRef.current = incoming;
    form.reset({
      technical: toCsv(skills.technical),
      soft: toCsv(skills.soft),
      languages: toCsv(skills.languages),
    });
  }, [form, skills]);

  useEffect(() => {
    const subscription = form.watch((values) => {
      const nextSkills: CVSkills = {
        technical: fromCsv(values.technical ?? ''),
        soft: fromCsv(values.soft ?? ''),
        languages: fromCsv(values.languages ?? ''),
      };

      const serialized = JSON.stringify(nextSkills);
      if (serialized === lastSyncedRef.current) {
        return;
      }
      lastSyncedRef.current = serialized;

      setData({
        ...useCVStore.getState().data,
        skills: nextSkills,
      });
    });

    return () => subscription.unsubscribe();
  }, [form, setData]);

  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="skills-technical">Technical skills</Label>
        <Input id="skills-technical" onPaste={pasteLineListAsCsv} {...form.register('technical')} />
        <p className="text-xs text-slate-500">Separate skills with commas.</p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="skills-soft">Soft skills</Label>
        <Input id="skills-soft" onPaste={pasteLineListAsCsv} {...form.register('soft')} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="skills-languages">Languages</Label>
        <Input id="skills-languages" onPaste={pasteLineListAsCsv} {...form.register('languages')} />
      </div>
    </div>
  );
}
