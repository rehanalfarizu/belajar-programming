interface Article {
  readonly id: string;
  title: string;
  draft: boolean;
}

function getField<T, Key extends keyof T>(value: T, key: Key): T[Key] {
  return value[key];
}

type Card = Pick<Article, 'id' | 'title'>;
type AllowedEdit = Partial<Pick<Article, 'title' | 'draft'>>;

const item: Card = { id: 'a', title: 'Memo' };
const edit: AllowedEdit = { title: 'Agenda' };
const next = { ...item, ...edit };
console.log(getField(next, 'id'));
console.log(getField(next, 'title'));
