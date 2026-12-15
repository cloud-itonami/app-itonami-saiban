import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignJudgeToCourt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    appointmentDate: {
      displayName: 'AppointmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    judgeName: {
      displayName: 'JudgeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgeRomaji: {
      displayName: 'JudgeRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specializationCode: {
      displayName: 'SpecializationCode';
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
   * Links a judge record to a court entity, updating the judge's active assignment and recording the appointment.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly appointmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgeName: ActionParam.PrimitiveType<'string'>;

    readonly judgeRomaji: ActionParam.PrimitiveType<'string'>;

    readonly specializationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a judge record to a court entity, updating the judge's active assignment and recording the appointment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignJudgeToCourt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignJudgeToCourt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a judge record to a court entity, updating the judge's active assignment and recording the appointment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [appointmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} judgeName
 * @param {ActionParam.PrimitiveType<"string">} judgeRomaji
 * @param {ActionParam.PrimitiveType<"string">} specializationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignJudgeToCourt extends ActionDefinition<assignJudgeToCourt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignJudgeToCourt';
    description: "Links a judge record to a court entity, updating the judge's active assignment and recording the appointment.";
    displayName: 'Assign Judge to Court';
    modifiedEntities: {
      SaibanJudge: {
        created: true;
        modified: false;
      };
    };
    parameters: assignJudgeToCourt.ParamsDefinition;
    rid: 'ri.action.assign-judge-to-court';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-judge-to-court';

    signatures: assignJudgeToCourt.Signatures;
  };
  apiName: 'assignJudgeToCourt';
  type: 'action';
  unsanitizedApiName: 'assign-judge-to-court';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignJudgeToCourt: assignJudgeToCourt = {
  apiName: 'assignJudgeToCourt',
  type: 'action',
  unsanitizedApiName: 'assign-judge-to-court',
  osdkMetadata: $osdkMetadata,
};
