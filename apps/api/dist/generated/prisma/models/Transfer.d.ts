import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TransferModel = runtime.Types.Result.DefaultSelection<Prisma.$TransferPayload>;
export type AggregateTransfer = {
    _count: TransferCountAggregateOutputType | null;
    _min: TransferMinAggregateOutputType | null;
    _max: TransferMaxAggregateOutputType | null;
};
export type TransferMinAggregateOutputType = {
    id: string | null;
    beneficiaryId: string | null;
    paymentId: string | null;
    splitExecutionId: string | null;
    status: $Enums.TransferStatus | null;
    providerTransferId: string | null;
    providerReference: string | null;
    requiresReconciliation: boolean | null;
    lastReconciledAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerTransactionId: string | null;
    settlementLedgerTransactionId: string | null;
    splitAllocationId: string | null;
};
export type TransferMaxAggregateOutputType = {
    id: string | null;
    beneficiaryId: string | null;
    paymentId: string | null;
    splitExecutionId: string | null;
    status: $Enums.TransferStatus | null;
    providerTransferId: string | null;
    providerReference: string | null;
    requiresReconciliation: boolean | null;
    lastReconciledAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerTransactionId: string | null;
    settlementLedgerTransactionId: string | null;
    splitAllocationId: string | null;
};
export type TransferCountAggregateOutputType = {
    id: number;
    beneficiaryId: number;
    paymentId: number;
    splitExecutionId: number;
    status: number;
    providerTransferId: number;
    providerReference: number;
    requiresReconciliation: number;
    lastReconciledAt: number;
    createdAt: number;
    updatedAt: number;
    ledgerTransactionId: number;
    settlementLedgerTransactionId: number;
    splitAllocationId: number;
    _all: number;
};
export type TransferMinAggregateInputType = {
    id?: true;
    beneficiaryId?: true;
    paymentId?: true;
    splitExecutionId?: true;
    status?: true;
    providerTransferId?: true;
    providerReference?: true;
    requiresReconciliation?: true;
    lastReconciledAt?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerTransactionId?: true;
    settlementLedgerTransactionId?: true;
    splitAllocationId?: true;
};
export type TransferMaxAggregateInputType = {
    id?: true;
    beneficiaryId?: true;
    paymentId?: true;
    splitExecutionId?: true;
    status?: true;
    providerTransferId?: true;
    providerReference?: true;
    requiresReconciliation?: true;
    lastReconciledAt?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerTransactionId?: true;
    settlementLedgerTransactionId?: true;
    splitAllocationId?: true;
};
export type TransferCountAggregateInputType = {
    id?: true;
    beneficiaryId?: true;
    paymentId?: true;
    splitExecutionId?: true;
    status?: true;
    providerTransferId?: true;
    providerReference?: true;
    requiresReconciliation?: true;
    lastReconciledAt?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerTransactionId?: true;
    settlementLedgerTransactionId?: true;
    splitAllocationId?: true;
    _all?: true;
};
export type TransferAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransferWhereInput;
    orderBy?: Prisma.TransferOrderByWithRelationInput | Prisma.TransferOrderByWithRelationInput[];
    cursor?: Prisma.TransferWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TransferCountAggregateInputType;
    _min?: TransferMinAggregateInputType;
    _max?: TransferMaxAggregateInputType;
};
export type GetTransferAggregateType<T extends TransferAggregateArgs> = {
    [P in keyof T & keyof AggregateTransfer]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTransfer[P]> : Prisma.GetScalarType<T[P], AggregateTransfer[P]>;
};
export type TransferGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransferWhereInput;
    orderBy?: Prisma.TransferOrderByWithAggregationInput | Prisma.TransferOrderByWithAggregationInput[];
    by: Prisma.TransferScalarFieldEnum[] | Prisma.TransferScalarFieldEnum;
    having?: Prisma.TransferScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TransferCountAggregateInputType | true;
    _min?: TransferMinAggregateInputType;
    _max?: TransferMaxAggregateInputType;
};
export type TransferGroupByOutputType = {
    id: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId: string | null;
    status: $Enums.TransferStatus;
    providerTransferId: string | null;
    providerReference: string | null;
    requiresReconciliation: boolean;
    lastReconciledAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    ledgerTransactionId: string | null;
    settlementLedgerTransactionId: string | null;
    splitAllocationId: string | null;
    _count: TransferCountAggregateOutputType | null;
    _min: TransferMinAggregateOutputType | null;
    _max: TransferMaxAggregateOutputType | null;
};
export type GetTransferGroupByPayload<T extends TransferGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TransferGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TransferGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TransferGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TransferGroupByOutputType[P]>;
}>>;
export type TransferWhereInput = {
    AND?: Prisma.TransferWhereInput | Prisma.TransferWhereInput[];
    OR?: Prisma.TransferWhereInput[];
    NOT?: Prisma.TransferWhereInput | Prisma.TransferWhereInput[];
    id?: Prisma.StringFilter<"Transfer"> | string;
    beneficiaryId?: Prisma.StringFilter<"Transfer"> | string;
    paymentId?: Prisma.StringFilter<"Transfer"> | string;
    splitExecutionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    status?: Prisma.EnumTransferStatusFilter<"Transfer"> | $Enums.TransferStatus;
    providerTransferId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    providerReference?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    requiresReconciliation?: Prisma.BoolFilter<"Transfer"> | boolean;
    lastReconciledAt?: Prisma.DateTimeNullableFilter<"Transfer"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    ledgerTransactionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    settlementLedgerTransactionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    splitAllocationId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryScalarRelationFilter, Prisma.BeneficiaryWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
    ledgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    settlementLedgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    splitAllocation?: Prisma.XOR<Prisma.SplitAllocationNullableScalarRelationFilter, Prisma.SplitAllocationWhereInput> | null;
};
export type TransferOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerTransferId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiresReconciliation?: Prisma.SortOrder;
    lastReconciledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    settlementLedgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    splitAllocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    beneficiary?: Prisma.BeneficiaryOrderByWithRelationInput;
    payment?: Prisma.PaymentOrderByWithRelationInput;
    splitExecution?: Prisma.SplitExecutionOrderByWithRelationInput;
    ledgerTransaction?: Prisma.LedgerTransactionOrderByWithRelationInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionOrderByWithRelationInput;
    splitAllocation?: Prisma.SplitAllocationOrderByWithRelationInput;
};
export type TransferWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    paymentId?: string;
    providerTransferId?: string;
    providerReference?: string;
    ledgerTransactionId?: string;
    settlementLedgerTransactionId?: string;
    splitAllocationId?: string;
    AND?: Prisma.TransferWhereInput | Prisma.TransferWhereInput[];
    OR?: Prisma.TransferWhereInput[];
    NOT?: Prisma.TransferWhereInput | Prisma.TransferWhereInput[];
    beneficiaryId?: Prisma.StringFilter<"Transfer"> | string;
    splitExecutionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    status?: Prisma.EnumTransferStatusFilter<"Transfer"> | $Enums.TransferStatus;
    requiresReconciliation?: Prisma.BoolFilter<"Transfer"> | boolean;
    lastReconciledAt?: Prisma.DateTimeNullableFilter<"Transfer"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryScalarRelationFilter, Prisma.BeneficiaryWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
    ledgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    settlementLedgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    splitAllocation?: Prisma.XOR<Prisma.SplitAllocationNullableScalarRelationFilter, Prisma.SplitAllocationWhereInput> | null;
}, "id" | "paymentId" | "providerReference" | "ledgerTransactionId" | "settlementLedgerTransactionId" | "splitAllocationId" | "providerTransferId">;
export type TransferOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerTransferId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiresReconciliation?: Prisma.SortOrder;
    lastReconciledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    settlementLedgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    splitAllocationId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.TransferCountOrderByAggregateInput;
    _max?: Prisma.TransferMaxOrderByAggregateInput;
    _min?: Prisma.TransferMinOrderByAggregateInput;
};
export type TransferScalarWhereWithAggregatesInput = {
    AND?: Prisma.TransferScalarWhereWithAggregatesInput | Prisma.TransferScalarWhereWithAggregatesInput[];
    OR?: Prisma.TransferScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TransferScalarWhereWithAggregatesInput | Prisma.TransferScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Transfer"> | string;
    beneficiaryId?: Prisma.StringWithAggregatesFilter<"Transfer"> | string;
    paymentId?: Prisma.StringWithAggregatesFilter<"Transfer"> | string;
    splitExecutionId?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
    status?: Prisma.EnumTransferStatusWithAggregatesFilter<"Transfer"> | $Enums.TransferStatus;
    providerTransferId?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
    providerReference?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
    requiresReconciliation?: Prisma.BoolWithAggregatesFilter<"Transfer"> | boolean;
    lastReconciledAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Transfer"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Transfer"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Transfer"> | Date | string;
    ledgerTransactionId?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
    settlementLedgerTransactionId?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
    splitAllocationId?: Prisma.StringNullableWithAggregatesFilter<"Transfer"> | string | null;
};
export type TransferCreateInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferCreateManyInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransferUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferListRelationFilter = {
    every?: Prisma.TransferWhereInput;
    some?: Prisma.TransferWhereInput;
    none?: Prisma.TransferWhereInput;
};
export type TransferOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TransferNullableScalarRelationFilter = {
    is?: Prisma.TransferWhereInput | null;
    isNot?: Prisma.TransferWhereInput | null;
};
export type TransferCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerTransferId?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    requiresReconciliation?: Prisma.SortOrder;
    lastReconciledAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    settlementLedgerTransactionId?: Prisma.SortOrder;
    splitAllocationId?: Prisma.SortOrder;
};
export type TransferMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerTransferId?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    requiresReconciliation?: Prisma.SortOrder;
    lastReconciledAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    settlementLedgerTransactionId?: Prisma.SortOrder;
    splitAllocationId?: Prisma.SortOrder;
};
export type TransferMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    providerTransferId?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    requiresReconciliation?: Prisma.SortOrder;
    lastReconciledAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    settlementLedgerTransactionId?: Prisma.SortOrder;
    splitAllocationId?: Prisma.SortOrder;
};
export type TransferCreateNestedManyWithoutBeneficiaryInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput> | Prisma.TransferCreateWithoutBeneficiaryInput[] | Prisma.TransferUncheckedCreateWithoutBeneficiaryInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutBeneficiaryInput | Prisma.TransferCreateOrConnectWithoutBeneficiaryInput[];
    createMany?: Prisma.TransferCreateManyBeneficiaryInputEnvelope;
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
};
export type TransferUncheckedCreateNestedManyWithoutBeneficiaryInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput> | Prisma.TransferCreateWithoutBeneficiaryInput[] | Prisma.TransferUncheckedCreateWithoutBeneficiaryInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutBeneficiaryInput | Prisma.TransferCreateOrConnectWithoutBeneficiaryInput[];
    createMany?: Prisma.TransferCreateManyBeneficiaryInputEnvelope;
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
};
export type TransferUpdateManyWithoutBeneficiaryNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput> | Prisma.TransferCreateWithoutBeneficiaryInput[] | Prisma.TransferUncheckedCreateWithoutBeneficiaryInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutBeneficiaryInput | Prisma.TransferCreateOrConnectWithoutBeneficiaryInput[];
    upsert?: Prisma.TransferUpsertWithWhereUniqueWithoutBeneficiaryInput | Prisma.TransferUpsertWithWhereUniqueWithoutBeneficiaryInput[];
    createMany?: Prisma.TransferCreateManyBeneficiaryInputEnvelope;
    set?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    disconnect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    delete?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    update?: Prisma.TransferUpdateWithWhereUniqueWithoutBeneficiaryInput | Prisma.TransferUpdateWithWhereUniqueWithoutBeneficiaryInput[];
    updateMany?: Prisma.TransferUpdateManyWithWhereWithoutBeneficiaryInput | Prisma.TransferUpdateManyWithWhereWithoutBeneficiaryInput[];
    deleteMany?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
};
export type TransferUncheckedUpdateManyWithoutBeneficiaryNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput> | Prisma.TransferCreateWithoutBeneficiaryInput[] | Prisma.TransferUncheckedCreateWithoutBeneficiaryInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutBeneficiaryInput | Prisma.TransferCreateOrConnectWithoutBeneficiaryInput[];
    upsert?: Prisma.TransferUpsertWithWhereUniqueWithoutBeneficiaryInput | Prisma.TransferUpsertWithWhereUniqueWithoutBeneficiaryInput[];
    createMany?: Prisma.TransferCreateManyBeneficiaryInputEnvelope;
    set?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    disconnect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    delete?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    update?: Prisma.TransferUpdateWithWhereUniqueWithoutBeneficiaryInput | Prisma.TransferUpdateWithWhereUniqueWithoutBeneficiaryInput[];
    updateMany?: Prisma.TransferUpdateManyWithWhereWithoutBeneficiaryInput | Prisma.TransferUpdateManyWithWhereWithoutBeneficiaryInput[];
    deleteMany?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
};
export type TransferCreateNestedOneWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutPaymentInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUncheckedCreateNestedOneWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutPaymentInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUpdateOneWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutPaymentInput;
    upsert?: Prisma.TransferUpsertWithoutPaymentInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutPaymentInput, Prisma.TransferUpdateWithoutPaymentInput>, Prisma.TransferUncheckedUpdateWithoutPaymentInput>;
};
export type TransferUncheckedUpdateOneWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutPaymentInput;
    upsert?: Prisma.TransferUpsertWithoutPaymentInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutPaymentInput, Prisma.TransferUpdateWithoutPaymentInput>, Prisma.TransferUncheckedUpdateWithoutPaymentInput>;
};
export type TransferCreateNestedManyWithoutSplitExecutionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput> | Prisma.TransferCreateWithoutSplitExecutionInput[] | Prisma.TransferUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitExecutionInput | Prisma.TransferCreateOrConnectWithoutSplitExecutionInput[];
    createMany?: Prisma.TransferCreateManySplitExecutionInputEnvelope;
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
};
export type TransferUncheckedCreateNestedManyWithoutSplitExecutionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput> | Prisma.TransferCreateWithoutSplitExecutionInput[] | Prisma.TransferUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitExecutionInput | Prisma.TransferCreateOrConnectWithoutSplitExecutionInput[];
    createMany?: Prisma.TransferCreateManySplitExecutionInputEnvelope;
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
};
export type TransferUpdateManyWithoutSplitExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput> | Prisma.TransferCreateWithoutSplitExecutionInput[] | Prisma.TransferUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitExecutionInput | Prisma.TransferCreateOrConnectWithoutSplitExecutionInput[];
    upsert?: Prisma.TransferUpsertWithWhereUniqueWithoutSplitExecutionInput | Prisma.TransferUpsertWithWhereUniqueWithoutSplitExecutionInput[];
    createMany?: Prisma.TransferCreateManySplitExecutionInputEnvelope;
    set?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    disconnect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    delete?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    update?: Prisma.TransferUpdateWithWhereUniqueWithoutSplitExecutionInput | Prisma.TransferUpdateWithWhereUniqueWithoutSplitExecutionInput[];
    updateMany?: Prisma.TransferUpdateManyWithWhereWithoutSplitExecutionInput | Prisma.TransferUpdateManyWithWhereWithoutSplitExecutionInput[];
    deleteMany?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
};
export type TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput> | Prisma.TransferCreateWithoutSplitExecutionInput[] | Prisma.TransferUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitExecutionInput | Prisma.TransferCreateOrConnectWithoutSplitExecutionInput[];
    upsert?: Prisma.TransferUpsertWithWhereUniqueWithoutSplitExecutionInput | Prisma.TransferUpsertWithWhereUniqueWithoutSplitExecutionInput[];
    createMany?: Prisma.TransferCreateManySplitExecutionInputEnvelope;
    set?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    disconnect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    delete?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    connect?: Prisma.TransferWhereUniqueInput | Prisma.TransferWhereUniqueInput[];
    update?: Prisma.TransferUpdateWithWhereUniqueWithoutSplitExecutionInput | Prisma.TransferUpdateWithWhereUniqueWithoutSplitExecutionInput[];
    updateMany?: Prisma.TransferUpdateManyWithWhereWithoutSplitExecutionInput | Prisma.TransferUpdateManyWithWhereWithoutSplitExecutionInput[];
    deleteMany?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
};
export type EnumTransferStatusFieldUpdateOperationsInput = {
    set?: $Enums.TransferStatus;
};
export type TransferCreateNestedOneWithoutLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutLedgerTransactionInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferCreateNestedOneWithoutSettlementLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSettlementLedgerTransactionInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutLedgerTransactionInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSettlementLedgerTransactionInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUpdateOneWithoutLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutLedgerTransactionInput;
    upsert?: Prisma.TransferUpsertWithoutLedgerTransactionInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutLedgerTransactionInput, Prisma.TransferUpdateWithoutLedgerTransactionInput>, Prisma.TransferUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSettlementLedgerTransactionInput;
    upsert?: Prisma.TransferUpsertWithoutSettlementLedgerTransactionInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutSettlementLedgerTransactionInput, Prisma.TransferUpdateWithoutSettlementLedgerTransactionInput>, Prisma.TransferUncheckedUpdateWithoutSettlementLedgerTransactionInput>;
};
export type TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutLedgerTransactionInput;
    upsert?: Prisma.TransferUpsertWithoutLedgerTransactionInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutLedgerTransactionInput, Prisma.TransferUpdateWithoutLedgerTransactionInput>, Prisma.TransferUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSettlementLedgerTransactionInput;
    upsert?: Prisma.TransferUpsertWithoutSettlementLedgerTransactionInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutSettlementLedgerTransactionInput, Prisma.TransferUpdateWithoutSettlementLedgerTransactionInput>, Prisma.TransferUncheckedUpdateWithoutSettlementLedgerTransactionInput>;
};
export type TransferCreateNestedOneWithoutSplitAllocationInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitAllocationInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUncheckedCreateNestedOneWithoutSplitAllocationInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitAllocationInput;
    connect?: Prisma.TransferWhereUniqueInput;
};
export type TransferUpdateOneWithoutSplitAllocationNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitAllocationInput;
    upsert?: Prisma.TransferUpsertWithoutSplitAllocationInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutSplitAllocationInput, Prisma.TransferUpdateWithoutSplitAllocationInput>, Prisma.TransferUncheckedUpdateWithoutSplitAllocationInput>;
};
export type TransferUncheckedUpdateOneWithoutSplitAllocationNestedInput = {
    create?: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
    connectOrCreate?: Prisma.TransferCreateOrConnectWithoutSplitAllocationInput;
    upsert?: Prisma.TransferUpsertWithoutSplitAllocationInput;
    disconnect?: Prisma.TransferWhereInput | boolean;
    delete?: Prisma.TransferWhereInput | boolean;
    connect?: Prisma.TransferWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TransferUpdateToOneWithWhereWithoutSplitAllocationInput, Prisma.TransferUpdateWithoutSplitAllocationInput>, Prisma.TransferUncheckedUpdateWithoutSplitAllocationInput>;
};
export type TransferCreateWithoutBeneficiaryInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateWithoutBeneficiaryInput = {
    id?: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferCreateOrConnectWithoutBeneficiaryInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput>;
};
export type TransferCreateManyBeneficiaryInputEnvelope = {
    data: Prisma.TransferCreateManyBeneficiaryInput | Prisma.TransferCreateManyBeneficiaryInput[];
    skipDuplicates?: boolean;
};
export type TransferUpsertWithWhereUniqueWithoutBeneficiaryInput = {
    where: Prisma.TransferWhereUniqueInput;
    update: Prisma.XOR<Prisma.TransferUpdateWithoutBeneficiaryInput, Prisma.TransferUncheckedUpdateWithoutBeneficiaryInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutBeneficiaryInput, Prisma.TransferUncheckedCreateWithoutBeneficiaryInput>;
};
export type TransferUpdateWithWhereUniqueWithoutBeneficiaryInput = {
    where: Prisma.TransferWhereUniqueInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutBeneficiaryInput, Prisma.TransferUncheckedUpdateWithoutBeneficiaryInput>;
};
export type TransferUpdateManyWithWhereWithoutBeneficiaryInput = {
    where: Prisma.TransferScalarWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateManyMutationInput, Prisma.TransferUncheckedUpdateManyWithoutBeneficiaryInput>;
};
export type TransferScalarWhereInput = {
    AND?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
    OR?: Prisma.TransferScalarWhereInput[];
    NOT?: Prisma.TransferScalarWhereInput | Prisma.TransferScalarWhereInput[];
    id?: Prisma.StringFilter<"Transfer"> | string;
    beneficiaryId?: Prisma.StringFilter<"Transfer"> | string;
    paymentId?: Prisma.StringFilter<"Transfer"> | string;
    splitExecutionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    status?: Prisma.EnumTransferStatusFilter<"Transfer"> | $Enums.TransferStatus;
    providerTransferId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    providerReference?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    requiresReconciliation?: Prisma.BoolFilter<"Transfer"> | boolean;
    lastReconciledAt?: Prisma.DateTimeNullableFilter<"Transfer"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transfer"> | Date | string;
    ledgerTransactionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    settlementLedgerTransactionId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
    splitAllocationId?: Prisma.StringNullableFilter<"Transfer"> | string | null;
};
export type TransferCreateWithoutPaymentInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateWithoutPaymentInput = {
    id?: string;
    beneficiaryId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferCreateOrConnectWithoutPaymentInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
};
export type TransferUpsertWithoutPaymentInput = {
    update: Prisma.XOR<Prisma.TransferUpdateWithoutPaymentInput, Prisma.TransferUncheckedUpdateWithoutPaymentInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutPaymentInput, Prisma.TransferUncheckedCreateWithoutPaymentInput>;
    where?: Prisma.TransferWhereInput;
};
export type TransferUpdateToOneWithWhereWithoutPaymentInput = {
    where?: Prisma.TransferWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutPaymentInput, Prisma.TransferUncheckedUpdateWithoutPaymentInput>;
};
export type TransferUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferCreateWithoutSplitExecutionInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateWithoutSplitExecutionInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferCreateOrConnectWithoutSplitExecutionInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput>;
};
export type TransferCreateManySplitExecutionInputEnvelope = {
    data: Prisma.TransferCreateManySplitExecutionInput | Prisma.TransferCreateManySplitExecutionInput[];
    skipDuplicates?: boolean;
};
export type TransferUpsertWithWhereUniqueWithoutSplitExecutionInput = {
    where: Prisma.TransferWhereUniqueInput;
    update: Prisma.XOR<Prisma.TransferUpdateWithoutSplitExecutionInput, Prisma.TransferUncheckedUpdateWithoutSplitExecutionInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSplitExecutionInput, Prisma.TransferUncheckedCreateWithoutSplitExecutionInput>;
};
export type TransferUpdateWithWhereUniqueWithoutSplitExecutionInput = {
    where: Prisma.TransferWhereUniqueInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutSplitExecutionInput, Prisma.TransferUncheckedUpdateWithoutSplitExecutionInput>;
};
export type TransferUpdateManyWithWhereWithoutSplitExecutionInput = {
    where: Prisma.TransferScalarWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateManyMutationInput, Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionInput>;
};
export type TransferCreateWithoutLedgerTransactionInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateWithoutLedgerTransactionInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferCreateOrConnectWithoutLedgerTransactionInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
};
export type TransferCreateWithoutSettlementLedgerTransactionInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    splitAllocation?: Prisma.SplitAllocationCreateNestedOneWithoutTransferInput;
};
export type TransferUncheckedCreateWithoutSettlementLedgerTransactionInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferCreateOrConnectWithoutSettlementLedgerTransactionInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
};
export type TransferUpsertWithoutLedgerTransactionInput = {
    update: Prisma.XOR<Prisma.TransferUpdateWithoutLedgerTransactionInput, Prisma.TransferUncheckedUpdateWithoutLedgerTransactionInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutLedgerTransactionInput>;
    where?: Prisma.TransferWhereInput;
};
export type TransferUpdateToOneWithWhereWithoutLedgerTransactionInput = {
    where?: Prisma.TransferWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutLedgerTransactionInput, Prisma.TransferUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type TransferUpdateWithoutLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferUpsertWithoutSettlementLedgerTransactionInput = {
    update: Prisma.XOR<Prisma.TransferUpdateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedUpdateWithoutSettlementLedgerTransactionInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedCreateWithoutSettlementLedgerTransactionInput>;
    where?: Prisma.TransferWhereInput;
};
export type TransferUpdateToOneWithWhereWithoutSettlementLedgerTransactionInput = {
    where?: Prisma.TransferWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutSettlementLedgerTransactionInput, Prisma.TransferUncheckedUpdateWithoutSettlementLedgerTransactionInput>;
};
export type TransferUpdateWithoutSettlementLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutSettlementLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferCreateWithoutSplitAllocationInput = {
    id?: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    beneficiary: Prisma.BeneficiaryCreateNestedOneWithoutTransfersInput;
    payment: Prisma.PaymentCreateNestedOneWithoutTransferInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutTransfersInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutTransferInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutSettledTransferInput;
};
export type TransferUncheckedCreateWithoutSplitAllocationInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
};
export type TransferCreateOrConnectWithoutSplitAllocationInput = {
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
};
export type TransferUpsertWithoutSplitAllocationInput = {
    update: Prisma.XOR<Prisma.TransferUpdateWithoutSplitAllocationInput, Prisma.TransferUncheckedUpdateWithoutSplitAllocationInput>;
    create: Prisma.XOR<Prisma.TransferCreateWithoutSplitAllocationInput, Prisma.TransferUncheckedCreateWithoutSplitAllocationInput>;
    where?: Prisma.TransferWhereInput;
};
export type TransferUpdateToOneWithWhereWithoutSplitAllocationInput = {
    where?: Prisma.TransferWhereInput;
    data: Prisma.XOR<Prisma.TransferUpdateWithoutSplitAllocationInput, Prisma.TransferUncheckedUpdateWithoutSplitAllocationInput>;
};
export type TransferUpdateWithoutSplitAllocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutSplitAllocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferCreateManyBeneficiaryInput = {
    id?: string;
    paymentId: string;
    splitExecutionId?: string | null;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutTransfersNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferUncheckedUpdateManyWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferCreateManySplitExecutionInput = {
    id?: string;
    beneficiaryId: string;
    paymentId: string;
    status?: $Enums.TransferStatus;
    providerTransferId?: string | null;
    providerReference?: string | null;
    requiresReconciliation?: boolean;
    lastReconciledAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerTransactionId?: string | null;
    settlementLedgerTransactionId?: string | null;
    splitAllocationId?: string | null;
};
export type TransferUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    beneficiary?: Prisma.BeneficiaryUpdateOneRequiredWithoutTransfersNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutTransferNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutTransferNestedInput;
    settlementLedgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutSettledTransferNestedInput;
    splitAllocation?: Prisma.SplitAllocationUpdateOneWithoutTransferNestedInput;
};
export type TransferUncheckedUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferUncheckedUpdateManyWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    beneficiaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransferStatusFieldUpdateOperationsInput | $Enums.TransferStatus;
    providerTransferId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiresReconciliation?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastReconciledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settlementLedgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitAllocationId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TransferSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    beneficiaryId?: boolean;
    paymentId?: boolean;
    splitExecutionId?: boolean;
    status?: boolean;
    providerTransferId?: boolean;
    providerReference?: boolean;
    requiresReconciliation?: boolean;
    lastReconciledAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerTransactionId?: boolean;
    settlementLedgerTransactionId?: boolean;
    splitAllocationId?: boolean;
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
}, ExtArgs["result"]["transfer"]>;
export type TransferSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    beneficiaryId?: boolean;
    paymentId?: boolean;
    splitExecutionId?: boolean;
    status?: boolean;
    providerTransferId?: boolean;
    providerReference?: boolean;
    requiresReconciliation?: boolean;
    lastReconciledAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerTransactionId?: boolean;
    settlementLedgerTransactionId?: boolean;
    splitAllocationId?: boolean;
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
}, ExtArgs["result"]["transfer"]>;
export type TransferSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    beneficiaryId?: boolean;
    paymentId?: boolean;
    splitExecutionId?: boolean;
    status?: boolean;
    providerTransferId?: boolean;
    providerReference?: boolean;
    requiresReconciliation?: boolean;
    lastReconciledAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerTransactionId?: boolean;
    settlementLedgerTransactionId?: boolean;
    splitAllocationId?: boolean;
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
}, ExtArgs["result"]["transfer"]>;
export type TransferSelectScalar = {
    id?: boolean;
    beneficiaryId?: boolean;
    paymentId?: boolean;
    splitExecutionId?: boolean;
    status?: boolean;
    providerTransferId?: boolean;
    providerReference?: boolean;
    requiresReconciliation?: boolean;
    lastReconciledAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerTransactionId?: boolean;
    settlementLedgerTransactionId?: boolean;
    splitAllocationId?: boolean;
};
export type TransferOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "beneficiaryId" | "paymentId" | "splitExecutionId" | "status" | "providerTransferId" | "providerReference" | "requiresReconciliation" | "lastReconciledAt" | "createdAt" | "updatedAt" | "ledgerTransactionId" | "settlementLedgerTransactionId" | "splitAllocationId", ExtArgs["result"]["transfer"]>;
export type TransferInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
};
export type TransferIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
};
export type TransferIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    beneficiary?: boolean | Prisma.BeneficiaryDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.Transfer$splitExecutionArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.Transfer$ledgerTransactionArgs<ExtArgs>;
    settlementLedgerTransaction?: boolean | Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>;
    splitAllocation?: boolean | Prisma.Transfer$splitAllocationArgs<ExtArgs>;
};
export type $TransferPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Transfer";
    objects: {
        beneficiary: Prisma.$BeneficiaryPayload<ExtArgs>;
        payment: Prisma.$PaymentPayload<ExtArgs>;
        splitExecution: Prisma.$SplitExecutionPayload<ExtArgs> | null;
        ledgerTransaction: Prisma.$LedgerTransactionPayload<ExtArgs> | null;
        settlementLedgerTransaction: Prisma.$LedgerTransactionPayload<ExtArgs> | null;
        splitAllocation: Prisma.$SplitAllocationPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        beneficiaryId: string;
        paymentId: string;
        splitExecutionId: string | null;
        status: $Enums.TransferStatus;
        providerTransferId: string | null;
        providerReference: string | null;
        requiresReconciliation: boolean;
        lastReconciledAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        ledgerTransactionId: string | null;
        settlementLedgerTransactionId: string | null;
        splitAllocationId: string | null;
    }, ExtArgs["result"]["transfer"]>;
    composites: {};
};
export type TransferGetPayload<S extends boolean | null | undefined | TransferDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TransferPayload, S>;
export type TransferCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TransferFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TransferCountAggregateInputType | true;
};
export interface TransferDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Transfer'];
        meta: {
            name: 'Transfer';
        };
    };
    findUnique<T extends TransferFindUniqueArgs>(args: Prisma.SelectSubset<T, TransferFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TransferFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TransferFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TransferFindFirstArgs>(args?: Prisma.SelectSubset<T, TransferFindFirstArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TransferFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TransferFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TransferFindManyArgs>(args?: Prisma.SelectSubset<T, TransferFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TransferCreateArgs>(args: Prisma.SelectSubset<T, TransferCreateArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TransferCreateManyArgs>(args?: Prisma.SelectSubset<T, TransferCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TransferCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TransferCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TransferDeleteArgs>(args: Prisma.SelectSubset<T, TransferDeleteArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TransferUpdateArgs>(args: Prisma.SelectSubset<T, TransferUpdateArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TransferDeleteManyArgs>(args?: Prisma.SelectSubset<T, TransferDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TransferUpdateManyArgs>(args: Prisma.SelectSubset<T, TransferUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TransferUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TransferUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TransferUpsertArgs>(args: Prisma.SelectSubset<T, TransferUpsertArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TransferCountArgs>(args?: Prisma.Subset<T, TransferCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TransferCountAggregateOutputType> : number>;
    aggregate<T extends TransferAggregateArgs>(args: Prisma.Subset<T, TransferAggregateArgs>): Prisma.PrismaPromise<GetTransferAggregateType<T>>;
    groupBy<T extends TransferGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TransferGroupByArgs['orderBy'];
    } : {
        orderBy?: TransferGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TransferGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransferGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TransferFieldRefs;
}
export interface Prisma__TransferClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    beneficiary<T extends Prisma.BeneficiaryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BeneficiaryDefaultArgs<ExtArgs>>): Prisma.Prisma__BeneficiaryClient<runtime.Types.Result.GetResult<Prisma.$BeneficiaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    payment<T extends Prisma.PaymentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PaymentDefaultArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    splitExecution<T extends Prisma.Transfer$splitExecutionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Transfer$splitExecutionArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ledgerTransaction<T extends Prisma.Transfer$ledgerTransactionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Transfer$ledgerTransactionArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    settlementLedgerTransaction<T extends Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Transfer$settlementLedgerTransactionArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    splitAllocation<T extends Prisma.Transfer$splitAllocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Transfer$splitAllocationArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TransferFieldRefs {
    readonly id: Prisma.FieldRef<"Transfer", 'String'>;
    readonly beneficiaryId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly paymentId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly splitExecutionId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly status: Prisma.FieldRef<"Transfer", 'TransferStatus'>;
    readonly providerTransferId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly providerReference: Prisma.FieldRef<"Transfer", 'String'>;
    readonly requiresReconciliation: Prisma.FieldRef<"Transfer", 'Boolean'>;
    readonly lastReconciledAt: Prisma.FieldRef<"Transfer", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Transfer", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Transfer", 'DateTime'>;
    readonly ledgerTransactionId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly settlementLedgerTransactionId: Prisma.FieldRef<"Transfer", 'String'>;
    readonly splitAllocationId: Prisma.FieldRef<"Transfer", 'String'>;
}
export type TransferFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where: Prisma.TransferWhereUniqueInput;
};
export type TransferFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where: Prisma.TransferWhereUniqueInput;
};
export type TransferFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
    orderBy?: Prisma.TransferOrderByWithRelationInput | Prisma.TransferOrderByWithRelationInput[];
    cursor?: Prisma.TransferWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransferScalarFieldEnum | Prisma.TransferScalarFieldEnum[];
};
export type TransferFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
    orderBy?: Prisma.TransferOrderByWithRelationInput | Prisma.TransferOrderByWithRelationInput[];
    cursor?: Prisma.TransferWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransferScalarFieldEnum | Prisma.TransferScalarFieldEnum[];
};
export type TransferFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
    orderBy?: Prisma.TransferOrderByWithRelationInput | Prisma.TransferOrderByWithRelationInput[];
    cursor?: Prisma.TransferWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransferScalarFieldEnum | Prisma.TransferScalarFieldEnum[];
};
export type TransferCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransferCreateInput, Prisma.TransferUncheckedCreateInput>;
};
export type TransferCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TransferCreateManyInput | Prisma.TransferCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TransferCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    data: Prisma.TransferCreateManyInput | Prisma.TransferCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TransferIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TransferUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransferUpdateInput, Prisma.TransferUncheckedUpdateInput>;
    where: Prisma.TransferWhereUniqueInput;
};
export type TransferUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TransferUpdateManyMutationInput, Prisma.TransferUncheckedUpdateManyInput>;
    where?: Prisma.TransferWhereInput;
    limit?: number;
};
export type TransferUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransferUpdateManyMutationInput, Prisma.TransferUncheckedUpdateManyInput>;
    where?: Prisma.TransferWhereInput;
    limit?: number;
    include?: Prisma.TransferIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TransferUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where: Prisma.TransferWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransferCreateInput, Prisma.TransferUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TransferUpdateInput, Prisma.TransferUncheckedUpdateInput>;
};
export type TransferDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where: Prisma.TransferWhereUniqueInput;
};
export type TransferDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransferWhereInput;
    limit?: number;
};
export type Transfer$splitExecutionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
};
export type Transfer$ledgerTransactionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type Transfer$settlementLedgerTransactionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type Transfer$splitAllocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where?: Prisma.SplitAllocationWhereInput;
};
export type TransferDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
};
