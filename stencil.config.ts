import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'stenciljs-boilerplate',
  buildEs5: false,
  outputTargets:[
    {
      type: 'dist',
      esmLoaderPath: '../loader'
    },
    {
      type: 'www',
      serviceWorker: null
    }
  ]
};
