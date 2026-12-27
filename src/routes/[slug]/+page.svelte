<script lang="ts">
	import { Button, Separator } from 'bits-ui';
	import { ArrowLeft, Clock } from '@lucide/svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let project = $derived(data.project);
	let embedUrl = $derived(`https://www.youtube-nocookie.com/embed/${project.youtubeId}`);
</script>

<SeoHead title={project.title} description={project.subtitle} path="/{project.slug}" />

{#snippet videoEmbed()}
	<iframe
		src={embedUrl}
		title={project.title}
		loading="lazy"
		allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
		referrerpolicy="strict-origin-when-cross-origin"
		allowfullscreen
		class="h-full w-full border-0"
	></iframe>
{/snippet}

<article class="flex flex-col gap-6">
	<div>
		<Button.Root
			href="/"
			class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-200/70 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
		>
			<ArrowLeft class="h-4 w-4" aria-hidden="true" />
			Back
		</Button.Root>
	</div>

	<header class="flex flex-col gap-2">
		<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
			<h1
				class="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100"
			>
				{project.title}
			</h1>
			<span
				class="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400"
			>
				<Clock class="h-3.5 w-3.5" aria-hidden="true" />
				{project.duration}
			</span>
		</div>
		<p class="text-sm text-neutral-600 sm:text-base dark:text-neutral-400">
			{project.subtitle}
		</p>
	</header>

	{#if project.aspectRatio === '9/16'}
		<div class="flex justify-center">
			<div
				class="aspect-[9/16] max-h-[70dvh] w-full max-w-[340px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 shadow-sm dark:border-neutral-800"
			>
				{@render videoEmbed()}
			</div>
		</div>
	{:else}
		<div
			class="aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 shadow-sm dark:border-neutral-800"
		>
			{@render videoEmbed()}
		</div>
	{/if}

	<Separator.Root class="h-px w-full bg-neutral-200 dark:bg-neutral-800" />

	<section aria-label="Technologies" class="flex flex-col gap-2.5">
		<h2 class="text-xs font-medium tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
			Technologies
		</h2>
		<ul class="flex flex-wrap gap-2">
			{#each project.technologies as tech (tech)}
				<li
					class="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
				>
					{tech}
				</li>
			{/each}
		</ul>
	</section>
</article>
