import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAuthorityMismatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    federalAuthorityId: {
      displayName: 'FederalAuthorityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mismatchCode: {
      displayName: 'MismatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionalAuthorityId: {
      displayName: 'RegionalAuthorityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a detected authority mismatch between federal and regional bodies for a registration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly federalAuthorityId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mismatchCode: ActionParam.PrimitiveType<'string'>;

    readonly regionalAuthorityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a detected authority mismatch between federal and regional bodies for a registration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAuthorityMismatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAuthorityMismatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a detected authority mismatch between federal and regional bodies for a registration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} federalAuthorityId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} mismatchCode
 * @param {ActionParam.PrimitiveType<"string">} regionalAuthorityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAuthorityMismatch extends ActionDefinition<flagAuthorityMismatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAuthorityMismatch';
    description: 'Record a detected authority mismatch between federal and regional bodies for a registration.';
    displayName: 'Flag Authority Mismatch';
    modifiedEntities: {
      AuthorityMismatch: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAuthorityMismatch.ParamsDefinition;
    rid: 'ri.action.flag-authority-mismatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-authority-mismatch';

    signatures: flagAuthorityMismatch.Signatures;
  };
  apiName: 'flagAuthorityMismatch';
  type: 'action';
  unsanitizedApiName: 'flag-authority-mismatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAuthorityMismatch: flagAuthorityMismatch = {
  apiName: 'flagAuthorityMismatch',
  type: 'action',
  unsanitizedApiName: 'flag-authority-mismatch',
  osdkMetadata: $osdkMetadata,
};
