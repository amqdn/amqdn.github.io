<script lang="ts">
	import { Button, Separator, Toggle, Tooltip } from 'bits-ui';
	import { Moon, Sun } from '@lucide/svelte';
	import { GITHUB_URL, LINKEDIN_URL, SITE_NAME } from '#lib/projects.ts';
	import { getTheme } from '#lib/theme.svelte.ts';

	const theme = getTheme();

	const GITHUB_ICON_PATH =
		'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12';

	const LINKEDIN_ICON_PATH =
		'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

	const iconButtonClass =
		'inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-200/70 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100';

	const tooltipContentClass =
		'z-50 rounded-md border border-neutral-200 bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-50 shadow-sm dark:border-neutral-700 dark:bg-neutral-100 dark:text-neutral-900';
</script>

{#snippet socialLink(href: string, label: string, iconPath: string)}
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root
					{...props}
					{href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={label}
					class={iconButtonClass}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="currentColor"
						class="h-[18px] w-[18px]"
						aria-hidden="true"
					>
						<path d={iconPath} />
					</svg>
				</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content sideOffset={6} class={tooltipContentClass}>{label}</Tooltip.Content>
	</Tooltip.Root>
{/snippet}

<header
	class="sticky top-0 z-40 border-b border-neutral-200/80 bg-neutral-50/85 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/85"
>
	<div class="mx-auto flex h-16 max-w-2xl items-center justify-between gap-4 px-5 sm:px-6">
		<a
			href="/"
			class="group flex min-w-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
		>
			<img
				src="/amqdn-bubble.png"
				alt={SITE_NAME}
				width="36"
				height="36"
				class="h-9 w-9 shrink-0 rounded-full border border-neutral-200 object-cover transition-transform duration-150 group-hover:scale-105 dark:border-neutral-800"
			/>
			<span
				class="truncate text-sm font-semibold tracking-tight text-neutral-900 sm:text-base dark:text-neutral-100"
			>
				{SITE_NAME}
			</span>
		</a>

		<nav aria-label="Links and appearance" class="flex shrink-0 items-center gap-1">
			{@render socialLink(LINKEDIN_URL, 'LinkedIn', LINKEDIN_ICON_PATH)}
			{@render socialLink(GITHUB_URL, 'GitHub', GITHUB_ICON_PATH)}

			<Separator.Root
				orientation="vertical"
				class="mx-1.5 h-5 w-px bg-neutral-200 dark:bg-neutral-800"
			/>

			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<Toggle.Root
							{...props}
							pressed={theme.dark}
							onPressedChange={(pressed) => theme.setDark(pressed)}
							aria-label={theme.dark ? 'Switch to light mode' : 'Switch to dark mode'}
							class={iconButtonClass}
						>
							{#if theme.dark}
								<Sun class="h-[18px] w-[18px]" aria-hidden="true" />
							{:else}
								<Moon class="h-[18px] w-[18px]" aria-hidden="true" />
							{/if}
						</Toggle.Root>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content sideOffset={6} class={tooltipContentClass}>
					{theme.dark ? 'Light mode' : 'Dark mode'}
				</Tooltip.Content>
			</Tooltip.Root>
		</nav>
	</div>
</header>
