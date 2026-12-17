export const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage,
  publishedAt,
  "author": author->name,
  "categories": categories[]->title
}`

export const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title,
  seoTitle,
  seoDescription,
  excerpt,
  mainImage,
  body,
  publishedAt,
  "author": author->{name, image, bio},
  "categories": categories[]->title
}`