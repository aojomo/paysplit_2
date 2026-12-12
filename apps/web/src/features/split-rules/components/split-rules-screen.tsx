'use client';

import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WorkspaceHeader } from '@/features/shared/components/workspace-header';
import { formatMinorUnits } from '@/lib/format-money';

import { SplitRuleForm } from './split-rule-form';
import {
  deleteSplitRule,
  getSplitRules,
  pauseSplitRule,
  resumeSplitRule,
  type SplitRule,
} from '../services/split-rules.service';

function formatPercent(basisPoints: number | null) {
  if (basisPoints === null) return '—';

  const decimals = (basisPoints % 100).toString().padStart(2, '0').replace(/0+$/, '');
  const percent = Math.floor(basisPoints / 100);
  return `${percent}${decimals ? `.${decimals}` : ''}%`;
}

export function SplitRulesScreen() {
  const cache = useQueryClient();
  const [createOpen, setCreateOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<SplitRule | null>(null);
  const [notice, setNotice] = useState('');
  const rules = useQuery({ queryKey: ['split-rules'], queryFn: getSplitRules });

  const pause = useMutation({
    mutationFn: pauseSplitRule,
    onSuccess: async () => {
      await cache.invalidateQueries({ queryKey: ['split-rules'] });
      setNotice('Split rule paused.');
    },
    onError: (error) => {
      setNotice(error instanceof Error ? error.message : 'Could not pause this rule.');
    },
  });

  const remove = useMutation({
    mutationFn: deleteSplitRule,
    onSuccess: async () => {
      await cache.invalidateQueries({ queryKey: ['split-rules'] });
      setNotice('Split rule deleted. Historical allocation records are retained.');
    },
    onError: (error) => {
      setNotice(error instanceof Error ? error.message : 'Could not delete this rule.');
    },
  });

  const resume = useMutation({
    mutationFn: resumeSplitRule,
    onSuccess: async () => {
      await cache.invalidateQueries({ queryKey: ['split-rules'] });
      setNotice('Split rule enabled.');
    },
    onError: (error) => {
      setNotice(error instanceof Error ? error.message : 'Could not enable this rule.');
    },
  });

  useEffect(() => {
    if (!createOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setCreateOpen(false);
      setEditingRule(null);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [createOpen]);

  const activeRules = rules.data?.filter((rule) => rule.isActive) ?? [];

  const closeDialog = () => {
    setCreateOpen(false);
    setEditingRule(null);
  };

  const requestPause = (rule: SplitRule) => {
    if (window.confirm(`Pause “${rule.name}”?`)) pause.mutate(rule.id);
  };

  const requestDelete = (rule: SplitRule) => {
    const message = `Delete “${rule.name}”? Historical allocations remain in transaction history.`;
    if (window.confirm(message)) remove.mutate(rule.id);
  };

  const openEdit = (rule: SplitRule) => {
    setEditingRule(rule);
    setCreateOpen(true);
  };

  const openCreate = () => {
    setEditingRule(null);
    setCreateOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#18212b]">
      <WorkspaceHeader active="split-rules" />
      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-7 lg:px-9">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs text-[#85909b]">Dashboard / Split Rules</p>
            <h1 className="m-0 font-arimo text-2xl font-normal sm:text-3xl">Split Rules</h1>
            <p className="mb-0 mt-1 text-sm text-[#73808c]">
              Choose how confirmed salary is allocated across your destinations.
            </p>
          </div>
          <Button onClick={openCreate} className="bg-[#28a8f2] hover:bg-[#168fd7]">
            Create Split Rule
          </Button>
        </div>

        <Card className="mb-5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="m-0 text-sm font-semibold">Your allocation setup</p>
              <p className="mb-0 mt-1 text-xs text-[#7b8792]">
                Active rules run in priority order after a salary receipt is confirmed.
              </p>
            </div>
            <div className="flex gap-7 text-sm">
              <span>
                <b>{activeRules.length}</b> active
              </span>
              <span>
                <b>{(rules.data?.length ?? 0) - activeRules.length}</b> paused
              </span>
            </div>
          </div>
          <p className="mb-0 mt-3 text-xs text-[#7b8792]">
            Allocation amounts depend on each confirmed salary and available balance.
          </p>
        </Card>

        {notice && (
          <p role="status" className="mb-4 rounded-lg bg-[#eaf6fe] p-3 text-sm text-[#246a94]">
            {notice}
          </p>
        )}

        <Card className="overflow-hidden p-0">
          <div className="flex items-center justify-between border-b border-[#edf0f2] px-5 py-4">
            <h2 className="m-0 text-base font-semibold">All Split Rules</h2>
            <span className="text-xs text-[#7b8792]">{rules.data?.length ?? 0} rules</span>
          </div>

          {rules.isLoading ? (
            <div className="p-8 text-center text-sm text-[#78848f]" role="status">
              Loading split rules…
            </div>
          ) : rules.error ? (
            <div className="p-8 text-center">
              <p role="alert" className="text-sm text-rose-700">
                {rules.error.message}
              </p>
              <Button variant="secondary" onClick={() => void rules.refetch()}>
                Try again
              </Button>
            </div>
          ) : !rules.data?.length ? (
            <div className="px-5 py-14 text-center">
              <p className="mb-1 font-semibold">No split rules yet</p>
              <p className="mb-5 mt-0 text-sm text-[#7b8792]">
                Create a rule to direct future salary allocations.
              </p>
              <Button onClick={openCreate} className="bg-[#28a8f2]">
                Create your first rule
              </Button>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#fafbfc] text-xs text-[#77838e]">
                    <tr>
                      {['Rule name', 'Destination', 'Method', 'Priority', 'Status', 'Action'].map(
                        (label) => (
                          <th key={label} className="px-5 py-3 font-medium">
                            {label}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {rules.data.map((rule) => (
                      <tr key={rule.id} className="border-t border-[#edf0f2]">
                        <td className="px-5 py-4 font-medium">{rule.name}</td>
                        <td className="px-5 py-4">
                          {rule.wallet?.name ?? rule.beneficiary?.name ?? 'Destination unavailable'}
                        </td>
                        <td className="px-5 py-4">
                          {rule.method === 'FIXED'
                            ? formatMinorUnits(rule.fixedMinor ?? '0')
                            : formatPercent(rule.percentageBps)}
                        </td>
                        <td className="px-5 py-4">{rule.priority}</td>
                        <td className="px-5 py-4">
                          <RuleStatus active={rule.isActive} />
                        </td>
                        <td className="px-5 py-4">
                          <RuleActions
                            active={rule.isActive}
                            disabled={pause.isPending || resume.isPending || remove.isPending}
                            onDelete={() => requestDelete(rule)}
                            onEdit={() => openEdit(rule)}
                            onPause={() => requestPause(rule)}
                            onResume={() => resume.mutate(rule.id)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 p-4 md:hidden">
                {rules.data.map((rule) => (
                  <article key={rule.id} className="rounded-lg border border-[#edf0f2] p-4">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="m-0 font-semibold">{rule.name}</p>
                        <p className="mb-0 mt-1 text-xs text-[#78848f]">
                          {rule.wallet?.name ?? rule.beneficiary?.name ?? 'Destination unavailable'}
                        </p>
                      </div>
                      <RuleStatus active={rule.isActive} />
                    </div>
                    <p className="mb-0 mt-3 text-sm">
                      {rule.method === 'FIXED'
                        ? formatMinorUnits(rule.fixedMinor ?? '0')
                        : formatPercent(rule.percentageBps)}{' '}
                      · Priority {rule.priority}
                    </p>
                    <RuleActions
                      active={rule.isActive}
                      disabled={pause.isPending || resume.isPending || remove.isPending}
                      onDelete={() => requestDelete(rule)}
                      onEdit={() => openEdit(rule)}
                      onPause={() => requestPause(rule)}
                      onResume={() => resume.mutate(rule.id)}
                    />
                  </article>
                ))}
              </div>
            </>
          )}
        </Card>
      </main>

      {createOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#07121c]/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-rule-title"
            className="my-auto w-full max-w-[560px] rounded-xl bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 id="create-rule-title" className="m-0 text-lg font-semibold">
                  {editingRule ? 'Edit Split Rule' : 'Create Split Rule'}
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#78848f]">
                  {editingRule
                    ? 'Update this salary allocation rule.'
                    : 'Add an allocation for future salary payments.'}
                </p>
              </div>
              <button
                aria-label="Close dialog"
                onClick={closeDialog}
                className="rounded p-2 text-[#71808c] hover:bg-[#f2f5f7]"
              >
                ×
              </button>
            </div>
            <SplitRuleForm
              key={editingRule?.id ?? 'new'}
              embedded
              editingRule={editingRule ?? undefined}
              onCreated={() => {
                closeDialog();
                setNotice(editingRule ? 'Split rule updated.' : 'Split rule created.');
                void cache.invalidateQueries({ queryKey: ['split-rules'] });
              }}
            />
          </section>
        </div>
      )}
    </div>
  );
}

function RuleStatus({ active }: { active: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs ${
        active ? 'bg-emerald-50 text-emerald-700' : 'bg-[#f0f2f4] text-[#66727d]'
      }`}
    >
      {active ? 'Active' : 'Paused'}
    </span>
  );
}

function RuleActions({
  active,
  disabled,
  onDelete,
  onEdit,
  onPause,
  onResume,
}: {
  active: boolean;
  disabled: boolean;
  onDelete: () => void;
  onEdit: () => void;
  onPause: () => void;
  onResume: () => void;
}) {
  return (
    <div className="mt-1 flex gap-3">
      <button disabled={disabled} onClick={onEdit} className="text-xs font-medium text-[#278bc4] disabled:opacity-50">
        Edit
      </button>
      {active && (
        <button disabled={disabled} onClick={onPause} className="text-xs font-medium text-[#278bc4] disabled:opacity-50">
          Pause
        </button>
      )}
      {!active && (
        <button disabled={disabled} onClick={onResume} className="text-xs font-medium text-[#278bc4] disabled:opacity-50">
          Enable
        </button>
      )}
      <button disabled={disabled} onClick={onDelete} className="text-xs font-medium text-rose-600 disabled:opacity-50">
        Delete
      </button>
    </div>
  );
}
