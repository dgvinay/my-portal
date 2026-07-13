export interface Blog {
  id: number;
  category: string;
  title: string;
  description: string;
  link: string;
}

export interface BlogList {
  blogs: Blog[];
}
