<script lang="ts">
	import { ArrowUpRight, ChevronRight } from '@lucide/svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import { projects, SITE_DESCRIPTION } from '#lib/projects.ts';

	const cardClass =
		'group flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-5 py-4 transition-all duration-150 hover:border-neutral-300 hover:bg-neutral-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700 dark:hover:bg-neutral-900';
</script>

<SeoHead title="Portfolio" description={SITE_DESCRIPTION} path="/" />

{#snippet projectInfo(title: string, subtitle: string)}
	<div class="min-w-0">
		<h2 class="text-base font-medium text-neutral-900 dark:text-neutral-100">
			{title}
		</h2>
		<p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
			{subtitle}
		</p>
	</div>
{/snippet}

<section class="my-auto flex flex-col gap-3" aria-label="Projects">
	<h1 class="sr-only">Portfolio</h1>
	{#each projects as project (project.title)}
		{#if project.kind === 'external'}
			<a href={project.href} target="_blank" rel="noopener noreferrer" class={cardClass}>
				{@render projectInfo(project.title, project.subtitle)}
				<ArrowUpRight
					class="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-700 dark:text-neutral-500 dark:group-hover:text-neutral-300"
					aria-hidden="true"
				/>
			</a>
		{:else}
			<a href="/{project.slug}" class={cardClass}>
				{@render projectInfo(project.title, project.subtitle)}
				<ChevronRight
					class="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-neutral-700 dark:text-neutral-500 dark:group-hover:text-neutral-300"
					aria-hidden="true"
				/>
			</a>
		{/if}
	{/each}
</section>
