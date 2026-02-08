import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: ['src/index', { input: 'src/cli', outDir: 'dist/cli.mjs' }],
  clean: true,
  declaration: true,
  externals: ['#nitro-queue-handlers'],
  rollup: {
    emitCJS: false,
    inlineDependencies: true,
  },
})
