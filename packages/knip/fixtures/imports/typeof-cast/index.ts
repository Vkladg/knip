declare const load: (path: string) => Promise<unknown>;

const { start, ...rest } = (await load('/server/destructured.ts')) as typeof import('./server/destructured');
start(rest);

((await load('/server/member.ts')) as typeof import('./server/member')).start();
((await load('/server/member.ts')) as typeof import('./server/member')).Mode.Dev;
