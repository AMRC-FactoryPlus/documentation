# Evidence for the comparison table

Each row on the welcome page's comparison table, with the files that back its Factory+ with ACS cell. Paths starting `amrc-connectivity-stack/` are in the ACS repository.

## Connect

**Connections** (strong)

- `docs/principles.mdx:78-82`
- `docs/edge/edge-agent.mdx:14-16`
- `amrc-connectivity-stack/acs-edge/lib/translator.ts:498-540`

**Device protocols** (strong)

- `amrc-connectivity-stack/acs-edge/lib/translator.ts:498-540`
- `amrc-connectivity-stack/acs-edge/lib/devices/ (EtherNetIP.ts, MQTT.ts, MTConnect.ts, OPCUA.ts, REST.ts, S7.ts, UDP.ts, websocket.ts, driver.ts)`
- `amrc-connectivity-stack/edge-helm-charts/charts/edge-agent/values.yaml:1-28`
- `amrc-connectivity-stack/edge-modbus, edge-bacnet, edge-ads, edge-ftp, edge-openprotocol, edge-rtde, edge-pathfindr, edge-tplink-smartplug`

**Adding a protocol** (strong)

- `docs/edge/driver-protocol.mdx:15-19`
- `docs/edge/edge-agent.mdx:20`
- `amrc-connectivity-stack/lib/js-edge-driver`
- `amrc-connectivity-stack/lib/py-edge-driver`
- `amrc-connectivity-stack/lib/rs-edge-driver`

**Machine traffic** (strong)

- `amrc-connectivity-stack/acs-edge/lib/device.ts:421-427`
- `docs/edge/edge-agent.mdx:46`
- `docs/edge/edge-agent.mdx:343-347`
- `docs/edge/driver-protocol.mdx:244`

**Onboarding** (medium)

- `amrc-connectivity-stack/acs-admin/src/pages/EdgeManager/Devices/Device.vue:36-50`
- `amrc-connectivity-stack/acs-admin/src/components/EdgeManager/Devices/NewDeviceDialog.vue`
- `docs/edge/edge-agent.mdx:16`
- `docs/principles.mdx:82`

## Manage the edge

**Edge management** (strong)

- `docs/edge/edge-agent.mdx:18`
- `docs/edge/edge-agent.mdx:42-43`
- `docs/edge/edge-agent.mdx:52`
- `amrc-connectivity-stack/acs-edge/lib/translator.ts:558-564`
- `amrc-connectivity-stack/acs-edge/lib/sparkplugNode.ts:173-177`
- `amrc-connectivity-stack/acs-edge/lib/sparkplugNode.ts:382-386`
- `amrc-connectivity-stack/edge-helm-charts/charts/edge-agent/templates/edge-agent.yaml:18`

**Edge deployments** (strong)

- `amrc-connectivity-stack/acs-edge-sync/lib/deployments.js:152-193`
- `amrc-connectivity-stack/acs-edge-sync/lib/deployments.js:210-244`
- `amrc-connectivity-stack/edge-helm-charts/charts/edge-cluster/templates/edge-sync.yaml`
- `amrc-connectivity-stack/edge-helm-charts/charts/edge-cluster/templates/flux.yaml`
- `docs/implementations.mdx:50-54`

**New edge cluster** (strong)

- `amrc-connectivity-stack/acs-gateway-depot/lib/depot.js:85-127` (a booted gateway waits for approval, then gets its installer settings)
- `amrc-connectivity-stack/acs-gateway-depot/lib/depot.js:213-216` (onboarding)
- `amrc-connectivity-stack/acs-gateway-depot/lib/autoinstall.js:103-151` (K3s and the rest installed from the depot)
- `amrc-connectivity-stack/acs-admin/src/components/GatewayDepot/ApproveForm.vue`
- `amrc-connectivity-stack/acs-cluster-manager/lib/clusters.js:199-225` (the cluster the gateway joins as)
- ACS PR #939, which added the Gateway Depot in v7.1.0

**Monitoring** (medium)

- `amrc-connectivity-stack/acs-monitor/lib/monitor/node.js:187-200`
- `amrc-connectivity-stack/acs-monitor/lib/sparkplug/device.js:89`
- `amrc-connectivity-stack/acs-monitor/lib/sparkplug/device.js:111-112`
- `amrc-connectivity-stack/acs-admin/src/store/useAlertStore.js:20-21`
- `amrc-connectivity-stack/acs-admin/src/components/Nav/Nav.vue:38-41`

## Secure

**Security** (strong)

- `docs/identity/authorisation.mdx:15-19`
- `docs/identity/authorisation.mdx:49`
- `docs/identity/authorisation.mdx:216-222`
- `docs/services/auth.mdx:140-149`
- `docs/services/mqtt.mdx:26-28`

**Identity** (strong)

- `docs/identity/principals.mdx:14-18`
- `docs/identity/principals.mdx:62`
- `docs/identity/principals.mdx:91`
- `docs/identity/authentication.mdx:87-97`
- `amrc-connectivity-stack/acs-keycloak-spi/README.md:1-25`
- `amrc-connectivity-stack/acs-mqtt/src/main/java/uk/co/amrc/factoryplus/hivemq_auth_krb/FPKrbAuthProvider.java:68`
- `amrc-connectivity-stack/acs-mqtt/src/main/java/uk/co/amrc/factoryplus/hivemq_auth_krb/FPKrbAuthProvider.java:128-133`

**Edge credentials** (strong)

- `amrc-connectivity-stack/edge-helm-charts/charts/edge-agent/templates/edge-agent-key.yaml:1-16`
- `amrc-connectivity-stack/acs-krb-keys-operator/crd/kerberos-keys.yaml:49-57`
- `amrc-connectivity-stack/acs-krb-keys-operator/crd/kerberos-keys.yaml:111-138`
- `amrc-connectivity-stack/acs-krb-keys-operator/lib/amrc/factoryplus/krbkeys/account.py:78-122`
- `amrc-connectivity-stack/acs-cluster-manager/lib/secrets.js:22-34`
- `amrc-connectivity-stack/acs-cluster-manager/lib/edge-deploy.js:46-48`
- `amrc-connectivity-stack/acs-edge/lib/translator.ts:563-570`
- `docs/edge/edge-agent.mdx:44`
- `docs/edge/edge-agent.mdx:319-325`

**Topic access** (strong)

- `docs/services/mqtt.mdx:17`
- `docs/services/mqtt.mdx:114`
- `docs/services/mqtt.mdx:137`
- `docs/identity/authorisation.mdx:155-165`
- `amrc-connectivity-stack/acs-mqtt/src/main/java/uk/co/amrc/factoryplus/hivemq_auth_krb/FPKrbAuthProvider.java:114-145`

**Compromised device** (medium)

- `amrc-connectivity-stack/acs-krb-keys-operator/lib/amrc/factoryplus/krbkeys/spec.py:63-71`
- `amrc-connectivity-stack/acs-krb-keys-operator/lib/amrc/factoryplus/krbkeys/account.py:134-143`
- `amrc-connectivity-stack/acs-krb-keys-operator/lib/amrc/factoryplus/krbkeys/__init__.py:41`
- `docs/identity/authentication.mdx:145`
- `docs/services/mqtt.mdx:141`

## Use the data

**Data models** (strong)

- `docs/data/schemas.mdx:16`
- `docs/data/schemas.mdx:59-61`
- `docs/data/sparkplug.mdx:20-28`

**Plant context** (strong)

- `amrc-connectivity-stack/uns-ingester-sparkplug/lib/isa95.ts:41-45`
- `amrc-connectivity-stack/uns-ingester-sparkplug/lib/mqttclient.ts:546-557`
- `docs/data/uns.mdx:42`
- `docs/data/uns.mdx:153-161`

**History** (strong)

- `amrc-connectivity-stack/historian-uns/src/mqttclient.ts:381-396`
- `docs/services/historian.mdx:76-93`

**Application access** (strong)

- `amrc-connectivity-stack/acs-i3x/lib/api-v1.ts:455-490`
- `amrc-connectivity-stack/acs-i3x/lib/subscriptions.ts:240-243`
- `docs/services/i3x.mdx:19`
- `docs/services/i3x.mdx:27`

## Scale and own

**Scalability** (strong)

- `docs/principles.mdx:78-84`
- `amrc-connectivity-stack/acs-admin/src/components/EdgeManager/EdgeClusters/NewClusterDialog.vue:9-48`
- `amrc-connectivity-stack/docs/architecture/edge-management/overview.md:36-40`
- `amrc-connectivity-stack/docs/architecture/edge-management/edge-bootstrap.md:50-54`
- `amrc-connectivity-stack/docs/architecture/edge-management/edge-bootstrap.md:79-82`

**Installation** (strong)

- `amrc-connectivity-stack/README.md:3`
- `amrc-connectivity-stack/docs/getting-started/installation.md:77`
- `docs/implementations.mdx:15-17`

**Replacing a system** (medium)

- `docs/services/specification.mdx:24`
- `docs/principles.mdx:78`
- `docs/principles.mdx:203`
- `docs/architecture.mdx:33`

**Standards** (strong)

- `docs/data/sparkplug.mdx:12`
- `docs/architecture.mdx:36`
- `docs/architecture.mdx:38-39`
- `docs/architecture.mdx:48`
- `docs/implementations.mdx:42`

**Licence** (strong)

- `amrc-connectivity-stack/LICENSE:1-3`
- `docs/implementations.mdx:13`
- `docs/implementations.mdx:19`
