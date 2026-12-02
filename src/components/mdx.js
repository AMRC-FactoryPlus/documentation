/* The components every page in docs/ can use without importing them,
 * as Docusaurus's MDXComponents provided them. Pages may still import
 * them explicitly. */
import {OpenSourceExample} from './OpenSourceExample';
import {Permission} from './PermissionUtils';
import {WellKnownUUID} from './WellKnownUUID';
import {OpenAPISpec} from './OpenAPISpec';
import {CentralCluster, EdgeCluster} from './Clusters';
import OpenAPISpecRenderer from './OpenAPISpecRenderer';
import {RestParameters, RestRequest, RestResponse} from './RestUtils';

export const mdxComponents = {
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
