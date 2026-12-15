import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceGovernorPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    entityName: {
      displayName: 'EntityName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFlaggedForReview: {
      displayName: 'IsFlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phase: {
      displayName: 'Phase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taxVerificationStatus: {
      displayName: 'TaxVerificationStatus';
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
   * Transition a registration to the next phase in the compliance pipeline, writing an audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phase?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taxVerificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a registration to the next phase in the compliance pipeline, writing an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceGovernorPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceGovernorPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a registration to the next phase in the compliance pipeline, writing an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedForReview]
 * @param {ActionParam.PrimitiveType<"string">} [phase]
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} taxVerificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceGovernorPhase extends ActionDefinition<advanceGovernorPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceGovernorPhase';
    description: 'Transition a registration to the next phase in the compliance pipeline, writing an audit ledger entry.';
    displayName: 'Advance Governor Phase';
    modifiedEntities: {
      MarketEntryRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceGovernorPhase.ParamsDefinition;
    rid: 'ri.action.advance-governor-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-governor-phase';

    signatures: advanceGovernorPhase.Signatures;
  };
  apiName: 'advanceGovernorPhase';
  type: 'action';
  unsanitizedApiName: 'advance-governor-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceGovernorPhase: advanceGovernorPhase = {
  apiName: 'advanceGovernorPhase',
  type: 'action',
  unsanitizedApiName: 'advance-governor-phase',
  osdkMetadata: $osdkMetadata,
};
