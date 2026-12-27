<script lang="ts">
	import './layout.css';
	import { Tooltip } from 'bits-ui';
	import Header from '#lib/components/Header.svelte';
	import { setTheme, ThemeState } from '#lib/theme.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	setTheme(new ThemeState());
</script>

<Tooltip.Provider delayDuration={250}>
	<div class="flex min-h-dvh flex-col">
		<Header />
		<main class="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-10 sm:px-6 sm:py-14">
			{@render children()}
		</main>
	</div>
</Tooltip.Provider>
