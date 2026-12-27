import { createContext } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';

const STORAGE_KEY = 'theme';

type ThemePreference = 'dark' | 'light' | null;

function readStoredPreference(): ThemePreference {
	if (typeof window === 'undefined') return null;
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored === 'dark' || stored === 'light' ? stored : null;
	} catch {
		return null;
	}
}

export class ThemeState {
	#systemDark = new MediaQuery('prefers-color-scheme: dark', false);
	#preference = $state<ThemePreference>(readStoredPreference());

	dark = $derived(
		this.#preference !== null ? this.#preference === 'dark' : this.#systemDark.current
	);

	constructor() {
		$effect(() => {
			document.documentElement.classList.toggle('dark', this.dark);
		});
	}

	setDark(value: boolean): void {
		this.#preference = value ? 'dark' : 'light';
		try {
			localStorage.setItem(STORAGE_KEY, this.#preference);
		} catch {
			// Ignore storage access errors
		}
	}
}

export const [getTheme, setTheme] = createContext<ThemeState>();
