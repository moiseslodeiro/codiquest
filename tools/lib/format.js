import prettier from 'prettier';

export async function formatGenerated(filePath, content) {
  const config = await prettier.resolveConfig(filePath);
  const options = { ...config, filepath: filePath };
  // The Svelte formatter needs a second pass to reach its stable layout for some long text blocks.
  const firstPass = await prettier.format(content, options);
  return prettier.format(firstPass, options);
}
