import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleTrialEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventStatus: {
      displayName: 'EventStatus';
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
    isVirtual: {
      displayName: 'IsVirtual';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resultSummary: {
      displayName: 'ResultSummary';
      multiplicity: false;
      nullable: true;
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
   * Creates a new trial event linked to an existing case, setting the hearing date and determining virtual or in-person format.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventStatus: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVirtual?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resultSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new trial event linked to an existing case, setting the hearing date and determining virtual or in-person format.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleTrialEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleTrialEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new trial event linked to an existing case, setting the hearing date and determining virtual or in-person format.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} eventStatus
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVirtual]
 * @param {ActionParam.PrimitiveType<"string">} [resultSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleTrialEvent extends ActionDefinition<scheduleTrialEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleTrialEvent';
    description: 'Creates a new trial event linked to an existing case, setting the hearing date and determining virtual or in-person format.';
    displayName: 'Schedule Trial Event';
    modifiedEntities: {
      SaibanTrialEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleTrialEvent.ParamsDefinition;
    rid: 'ri.action.schedule-trial-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-trial-event';

    signatures: scheduleTrialEvent.Signatures;
  };
  apiName: 'scheduleTrialEvent';
  type: 'action';
  unsanitizedApiName: 'schedule-trial-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleTrialEvent: scheduleTrialEvent = {
  apiName: 'scheduleTrialEvent',
  type: 'action',
  unsanitizedApiName: 'schedule-trial-event',
  osdkMetadata: $osdkMetadata,
};
