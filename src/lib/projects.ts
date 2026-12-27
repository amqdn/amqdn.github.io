export const SITE_NAME = 'Andrew Minh Nguyen';
export const SITE_URL = 'https://amqdn.com';
export const SITE_DESCRIPTION = 'Andrew Minh Nguyen | Portfolio';
export const GITHUB_URL = 'https://github.com/amqdn';
export const LINKEDIN_URL = 'https://linkedin.com/in/amqdn';

export interface ExternalProject {
	kind: 'external';
	title: string;
	subtitle: string;
	href: string;
}

export interface VideoProject {
	kind: 'video';
	slug: string;
	title: string;
	subtitle: string;
	youtubeId: string;
	duration: string;
	aspectRatio: '9/16' | '16/9';
	technologies: string[];
}

export type Project = ExternalProject | VideoProject;

export const projects: Project[] = [
	{
		kind: 'external',
		title: 'llama.cpp (Contributor)',
		subtitle: 'Enabled cross-compilation for Android',
		href: 'https://github.com/ggerganov/llama.cpp/pull/9672'
	},
	{
		kind: 'video',
		slug: 'llama-on-mobile',
		title: 'Llama on Mobile',
		subtitle: 'Deployed LLM app locally (on-device) with chat interface',
		youtubeId: '6hfNOIa4evU',
		duration: '1m 54s',
		aspectRatio: '9/16',
		technologies: ['llama.cpp', 'C/C++', 'Dart FFI', 'Flutter', 'CMake', 'Android']
	},
	{
		kind: 'video',
		slug: 'congress-rag',
		title: 'Congressional Hearing RAG',
		subtitle: 'Prototyped RAG chatbot with Congressional Hearing video archive',
		youtubeId: 't03WXqhZ38I',
		duration: '8m 08s',
		aspectRatio: '16/9',
		technologies: ['LangChain', 'OpenAI API', 'Hugging Face Transformers', 'PyTorch', 'Streamlit']
	},
	{
		kind: 'video',
		slug: 'shopping-list',
		title: 'Shopping List App',
		subtitle: 'Deployed app using BLoC state management and Hive CE',
		youtubeId: 'ou94aD3N3CA',
		duration: '1m 51s',
		aspectRatio: '16/9',
		technologies: ['Dart', 'Flutter', 'Bloc', 'Hive']
	}
];

export const videoProjects: VideoProject[] = projects.filter(
	(project): project is VideoProject => project.kind === 'video'
);

export function getVideoProject(slug: string): VideoProject | undefined {
	return videoProjects.find((project) => project.slug === slug);
}
