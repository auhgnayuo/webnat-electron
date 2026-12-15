# Electron Native 2.1.0 release

This package is distributed from Git, not from the public npm registry. Its package name is also
`webnat`, so **do not run npm publish here**: that name belongs to the Web SDK release. `private: true`
prevents accidental registry publication while preserving Git installation and prepare/build hooks.

Git tag: **v2.1.0**. Version metadata, WebnatVersion and the lockfile root are all 2.1.0.
The shared contracts stay on v1 / v2 (`contracts/v2/manifest.json` `release` remains `2.0.1`, the
release that defined the v2 contract): a toolchain / compatibility release does not change the wire
contract. CI covers Node 16, 18 and 22.

```bash
npm ci
npm test
# Requires the adjacent webnat-web/dist/index.js built for 2.1.0:
npm run test:interop
```

Once the release commit and v2.1.0 tag are pushed, the Git-distributed release is available:

```bash
npm install 'git+ssh://git@github.com/auhgnayuo/webnat-electron.git#v2.1.0'
```

There is no additional registry publication command. An optional GitHub Release can be created in the
GitHub UI for v2.1.0 using the 2.1.0 CHANGELOG section. Upgrade `miniprogram-electron` to this tag at
the same time; the Web SDK (`webnat-web` 2.1.0) is already released.
