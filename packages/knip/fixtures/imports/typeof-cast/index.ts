declare const load: (path: string) => Promise<unknown>;

const { start } = (await load('/server/destructured.ts')) as typeof import('./server/destructured');
start();

const server = (await load('/server/bound.ts')) as typeof import('./server/bound');
server.start();

((await load('/server/member.ts')) as typeof import('./server/member')).start();
((await load('/server/member.ts')) as typeof import('./server/member')).Mode.Dev;

const annotated: typeof import('./server/annotated') = JSON.parse('{}');
annotated.start();
