import { error } from '@sveltejs/kit';
import { getVideoProject, videoProjects } from '#lib/projects.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return videoProjects.map((project) => ({ slug: project.slug }));
};

export const load: PageLoad = ({ params }) => {
	const project = getVideoProject(params.slug);
	if (!project) {
		error(404, 'Project not found');
	}
	return { project };
};
