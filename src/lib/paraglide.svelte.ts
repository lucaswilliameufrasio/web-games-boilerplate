import type { Locale as _Locale } from '#lib/paraglide/runtime.js';
import { browser } from '$app/env';
import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import type { Path } from '$app/types';
import { page } from '$app/state';

import {
	baseLocale,
	localizeHref,
	overwriteGetLocale,
	overwriteSetLocale,
	toLocale
} from '#lib/paraglide/runtime.js';

export class Locale {
	#current: _Locale = $state(
		toLocale(browser && document.querySelector('html')?.lang) ?? baseLocale
	);

	constructor() {
		overwriteGetLocale(() => this.#current);

		overwriteSetLocale((locale) => {
			this.#current = locale;
			void goto(resolve(localizeHref(page.url.pathname, { locale }) as Path));
		});
	}
}
