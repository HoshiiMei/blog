export interface PostData {
    title: string,
    href: string,
    sourcePath: string,
    dir: string,
    create: number,
    update: number,
    tags?: string[],
    cover?: string,
    excerpt: string,
}
export declare const data: PostData[]
