import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
import {
  rehypeCodeDefaultOptions,
  remarkImage,
} from 'fumadocs-core/mdx-plugins';
import { transformerMetaHighlight } from '@shikijs/transformers';

export const { docs, meta } = defineDocs({
  dir: 'content/docs',
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultLanguage: 'typescript',
      defaultColor: false,
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        transformerMetaHighlight(),
      ],
      filterMetaString: (meta) => meta.replace(/filename="[^"]*"/, ''),
      parseMetaString(meta) {
        const filenameMatch = /filename="([^"]*)"/.exec(meta);
        if (filenameMatch) {
          return {
            title: filenameMatch[1],
          };
        }
        return {};
      },
    },
    remarkPlugins: [remarkImage],
  },
});
