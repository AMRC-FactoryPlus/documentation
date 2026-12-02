/* Adds the Factory+ components to MDX scope, so a page can use them
 * without importing them. Pages may still import them explicitly. */
import MDXComponents from '@theme-original/MDXComponents';
import {OpenSourceExample} from '@site/src/components/OpenSourceExample';
import {Permission} from '@site/src/components/PermissionUtils';
import {WellKnownUUID} from '@site/src/components/WellKnownUUID';
import {OpenAPISpec} from '@site/src/components/OpenAPISpec';
import {CentralCluster, EdgeCluster} from '@site/src/components/Clusters';
import OpenAPISpecRenderer from '@site/src/components/OpenAPISpecRenderer';
import {RestParameters, RestRequest, RestResponse} from '@site/src/components/RestUtils';

export default {
    ...MDXComponents,
    OpenSourceExample,
    CentralCluster,
    EdgeCluster,
    Permission,
    WellKnownUUID,
    OpenAPISpec,
    OpenAPISpecRenderer,
    RestRequest,
    RestParameters,
    RestResponse,
};
