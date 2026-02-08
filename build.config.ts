import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: ['src/index', 'src/runtime/plugin', { input: 'src/cli', outDir: 'dist/cli.mjs' }],
  clean: true,
  declaration: true,
  externals: ['#queue-handlers'],
  rollup: {
    emitCJS: false,
    inlineDependencies: true,
  },
})
