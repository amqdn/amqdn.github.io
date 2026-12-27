<script lang="ts">
	import { page } from '$app/state';
	import { Button } from 'bits-ui';
	import { ArrowLeft } from '@lucide/svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
</script>

<SeoHead title="Not Found" description="Page not found" />

<section class="my-auto flex flex-col items-center gap-4 text-center">
	<p class="text-sm font-medium text-neutral-500 dark:text-neutral-400">{page.status}</p>
	<h1 class="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
		{page.error?.message ?? 'Page not found'}
	</h1>
	<Button.Root
		href="/"
		class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
	>
		<ArrowLeft class="h-4 w-4" aria-hidden="true" />
		Back to portfolio
	</Button.Root>
</section>
