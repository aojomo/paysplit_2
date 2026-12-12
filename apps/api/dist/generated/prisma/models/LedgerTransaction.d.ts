import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LedgerTransactionModel = runtime.Types.Result.DefaultSelection<Prisma.$LedgerTransactionPayload>;
export type AggregateLedgerTransaction = {
    _count: LedgerTransactionCountAggregateOutputType | null;
    _min: LedgerTransactionMinAggregateOutputType | null;
    _max: LedgerTransactionMaxAggregateOutputType | null;
};
export type LedgerTransactionMinAggregateOutputType = {
    id: string | null;
    reference: string | null;
    idempotencyKey: string | null;
    description: string | null;
    currency: string | null;
    createdAt: Date | null;
    splitExecutionId: string | null;
};
export type LedgerTransactionMaxAggregateOutputType = {
    id: string | null;
    reference: string | null;
    idempotencyKey: string | null;
    description: string | null;
    currency: string | null;
    createdAt: Date | null;
    splitExecutionId: string | null;
};
export type LedgerTransactionCountAggregateOutputType = {
    id: number;
    reference: number;
    idempotencyKey: number;
    description: number;
    currency: number;
    createdAt: number;
    splitExecutionId: number;
    _all: number;
};
export type LedgerTransactionMinAggregateInputType = {
    id?: true;
    reference?: true;
    idempotencyKey?: true;
    description?: true;
    currency?: true;
    createdAt?: true;
    splitExecutionId?: true;
};
export type LedgerTransactionMaxAggregateInputType = {
    id?: true;
    reference?: true;
    idempotencyKey?: true;
    description?: true;
    currency?: true;
    createdAt?: true;
    splitExecutionId?: true;
};
export type LedgerTransactionCountAggregateInputType = {
    id?: true;
    reference?: true;
    idempotencyKey?: true;
    description?: true;
    currency?: true;
    createdAt?: true;
    splitExecutionId?: true;
    _all?: true;
};
export type LedgerTransactionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerTransactionWhereInput;
    orderBy?: Prisma.LedgerTransactionOrderByWithRelationInput | Prisma.LedgerTransactionOrderByWithRelationInput[];
    cursor?: Prisma.LedgerTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LedgerTransactionCountAggregateInputType;
    _min?: LedgerTransactionMinAggregateInputType;
    _max?: LedgerTransactionMaxAggregateInputType;
};
export type GetLedgerTransactionAggregateType<T extends LedgerTransactionAggregateArgs> = {
    [P in keyof T & keyof AggregateLedgerTransaction]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLedgerTransaction[P]> : Prisma.GetScalarType<T[P], AggregateLedgerTransaction[P]>;
};
export type LedgerTransactionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerTransactionWhereInput;
    orderBy?: Prisma.LedgerTransactionOrderByWithAggregationInput | Prisma.LedgerTransactionOrderByWithAggregationInput[];
    by: Prisma.LedgerTransactionScalarFieldEnum[] | Prisma.LedgerTransactionScalarFieldEnum;
    having?: Prisma.LedgerTransactionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LedgerTransactionCountAggregateInputType | true;
    _min?: LedgerTransactionMinAggregateInputType;
    _max?: LedgerTransactionMaxAggregateInputType;
};
export type LedgerTransactionGroupByOutputType = {
    id: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt: Date;
    splitExecutionId: string | null;
    _count: LedgerTransactionCountAggregateOutputType | null;
    _min: LedgerTransactionMinAggregateOutputType | null;
    _max: LedgerTransactionMaxAggregateOutputType | null;
};
export type GetLedgerTransactionGroupByPayload<T extends LedgerTransactionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LedgerTransactionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LedgerTransactionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LedgerTransactionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LedgerTransactionGroupByOutputType[P]>;
}>>;
export type LedgerTransactionWhereInput = {
    AND?: Prisma.LedgerTransactionWhereInput | Prisma.LedgerTransactionWhereInput[];
    OR?: Prisma.LedgerTransactionWhereInput[];
    NOT?: Prisma.LedgerTransactionWhereInput | Prisma.LedgerTransactionWhereInput[];
    id?: Prisma.StringFilter<"LedgerTransaction"> | string;
    reference?: Prisma.StringFilter<"LedgerTransaction"> | string;
    idempotencyKey?: Prisma.StringFilter<"LedgerTransaction"> | string;
    description?: Prisma.StringFilter<"LedgerTransaction"> | string;
    currency?: Prisma.StringFilter<"LedgerTransaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerTransaction"> | Date | string;
    splitExecutionId?: Prisma.StringNullableFilter<"LedgerTransaction"> | string | null;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
    transfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
    settledTransfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
    allocation?: Prisma.XOR<Prisma.SplitAllocationNullableScalarRelationFilter, Prisma.SplitAllocationWhereInput> | null;
    entries?: Prisma.LedgerEntryListRelationFilter;
};
export type LedgerTransactionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    reference?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    splitExecution?: Prisma.SplitExecutionOrderByWithRelationInput;
    transfer?: Prisma.TransferOrderByWithRelationInput;
    settledTransfer?: Prisma.TransferOrderByWithRelationInput;
    allocation?: Prisma.SplitAllocationOrderByWithRelationInput;
    entries?: Prisma.LedgerEntryOrderByRelationAggregateInput;
};
export type LedgerTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    reference?: string;
    idempotencyKey?: string;
    AND?: Prisma.LedgerTransactionWhereInput | Prisma.LedgerTransactionWhereInput[];
    OR?: Prisma.LedgerTransactionWhereInput[];
    NOT?: Prisma.LedgerTransactionWhereInput | Prisma.LedgerTransactionWhereInput[];
    description?: Prisma.StringFilter<"LedgerTransaction"> | string;
    currency?: Prisma.StringFilter<"LedgerTransaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerTransaction"> | Date | string;
    splitExecutionId?: Prisma.StringNullableFilter<"LedgerTransaction"> | string | null;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
    transfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
    settledTransfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
    allocation?: Prisma.XOR<Prisma.SplitAllocationNullableScalarRelationFilter, Prisma.SplitAllocationWhereInput> | null;
    entries?: Prisma.LedgerEntryListRelationFilter;
}, "id" | "reference" | "idempotencyKey">;
export type LedgerTransactionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    reference?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.LedgerTransactionCountOrderByAggregateInput;
    _max?: Prisma.LedgerTransactionMaxOrderByAggregateInput;
    _min?: Prisma.LedgerTransactionMinOrderByAggregateInput;
};
export type LedgerTransactionScalarWhereWithAggregatesInput = {
    AND?: Prisma.LedgerTransactionScalarWhereWithAggregatesInput | Prisma.LedgerTransactionScalarWhereWithAggregatesInput[];
    OR?: Prisma.LedgerTransactionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LedgerTransactionScalarWhereWithAggregatesInput | Prisma.LedgerTransactionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"LedgerTransaction"> | string;
    reference?: Prisma.StringWithAggregatesFilter<"LedgerTransaction"> | string;
    idempotencyKey?: Prisma.StringWithAggregatesFilter<"LedgerTransaction"> | string;
    description?: Prisma.StringWithAggregatesFilter<"LedgerTransaction"> | string;
    currency?: Prisma.StringWithAggregatesFilter<"LedgerTransaction"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LedgerTransaction"> | Date | string;
    splitExecutionId?: Prisma.StringNullableWithAggregatesFilter<"LedgerTransaction"> | string | null;
};
export type LedgerTransactionCreateInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUncheckedCreateInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionCreateManyInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
};
export type LedgerTransactionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LedgerTransactionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type LedgerTransactionListRelationFilter = {
    every?: Prisma.LedgerTransactionWhereInput;
    some?: Prisma.LedgerTransactionWhereInput;
    none?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LedgerTransactionNullableScalarRelationFilter = {
    is?: Prisma.LedgerTransactionWhereInput | null;
    isNot?: Prisma.LedgerTransactionWhereInput | null;
};
export type LedgerTransactionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reference?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
};
export type LedgerTransactionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reference?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
};
export type LedgerTransactionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reference?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
};
export type LedgerTransactionScalarRelationFilter = {
    is?: Prisma.LedgerTransactionWhereInput;
    isNot?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionCreateNestedManyWithoutSplitExecutionInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput> | Prisma.LedgerTransactionCreateWithoutSplitExecutionInput[] | Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput | Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput[];
    createMany?: Prisma.LedgerTransactionCreateManySplitExecutionInputEnvelope;
    connect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
};
export type LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput> | Prisma.LedgerTransactionCreateWithoutSplitExecutionInput[] | Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput | Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput[];
    createMany?: Prisma.LedgerTransactionCreateManySplitExecutionInputEnvelope;
    connect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
};
export type LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput> | Prisma.LedgerTransactionCreateWithoutSplitExecutionInput[] | Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput | Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput[];
    upsert?: Prisma.LedgerTransactionUpsertWithWhereUniqueWithoutSplitExecutionInput | Prisma.LedgerTransactionUpsertWithWhereUniqueWithoutSplitExecutionInput[];
    createMany?: Prisma.LedgerTransactionCreateManySplitExecutionInputEnvelope;
    set?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    disconnect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    delete?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    connect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    update?: Prisma.LedgerTransactionUpdateWithWhereUniqueWithoutSplitExecutionInput | Prisma.LedgerTransactionUpdateWithWhereUniqueWithoutSplitExecutionInput[];
    updateMany?: Prisma.LedgerTransactionUpdateManyWithWhereWithoutSplitExecutionInput | Prisma.LedgerTransactionUpdateManyWithWhereWithoutSplitExecutionInput[];
    deleteMany?: Prisma.LedgerTransactionScalarWhereInput | Prisma.LedgerTransactionScalarWhereInput[];
};
export type LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput> | Prisma.LedgerTransactionCreateWithoutSplitExecutionInput[] | Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput[];
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput | Prisma.LedgerTransactionCreateOrConnectWithoutSplitExecutionInput[];
    upsert?: Prisma.LedgerTransactionUpsertWithWhereUniqueWithoutSplitExecutionInput | Prisma.LedgerTransactionUpsertWithWhereUniqueWithoutSplitExecutionInput[];
    createMany?: Prisma.LedgerTransactionCreateManySplitExecutionInputEnvelope;
    set?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    disconnect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    delete?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    connect?: Prisma.LedgerTransactionWhereUniqueInput | Prisma.LedgerTransactionWhereUniqueInput[];
    update?: Prisma.LedgerTransactionUpdateWithWhereUniqueWithoutSplitExecutionInput | Prisma.LedgerTransactionUpdateWithWhereUniqueWithoutSplitExecutionInput[];
    updateMany?: Prisma.LedgerTransactionUpdateManyWithWhereWithoutSplitExecutionInput | Prisma.LedgerTransactionUpdateManyWithWhereWithoutSplitExecutionInput[];
    deleteMany?: Prisma.LedgerTransactionScalarWhereInput | Prisma.LedgerTransactionScalarWhereInput[];
};
export type LedgerTransactionCreateNestedOneWithoutTransferInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutTransferInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutTransferInput;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionCreateNestedOneWithoutSettledTransferInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutSettledTransferInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSettledTransferInput;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionUpdateOneWithoutTransferNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutTransferInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutTransferInput;
    upsert?: Prisma.LedgerTransactionUpsertWithoutTransferInput;
    disconnect?: Prisma.LedgerTransactionWhereInput | boolean;
    delete?: Prisma.LedgerTransactionWhereInput | boolean;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerTransactionUpdateToOneWithWhereWithoutTransferInput, Prisma.LedgerTransactionUpdateWithoutTransferInput>, Prisma.LedgerTransactionUncheckedUpdateWithoutTransferInput>;
};
export type LedgerTransactionUpdateOneWithoutSettledTransferNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutSettledTransferInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutSettledTransferInput;
    upsert?: Prisma.LedgerTransactionUpsertWithoutSettledTransferInput;
    disconnect?: Prisma.LedgerTransactionWhereInput | boolean;
    delete?: Prisma.LedgerTransactionWhereInput | boolean;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerTransactionUpdateToOneWithWhereWithoutSettledTransferInput, Prisma.LedgerTransactionUpdateWithoutSettledTransferInput>, Prisma.LedgerTransactionUncheckedUpdateWithoutSettledTransferInput>;
};
export type LedgerTransactionCreateNestedOneWithoutAllocationInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedCreateWithoutAllocationInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutAllocationInput;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionUpdateOneWithoutAllocationNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedCreateWithoutAllocationInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutAllocationInput;
    upsert?: Prisma.LedgerTransactionUpsertWithoutAllocationInput;
    disconnect?: Prisma.LedgerTransactionWhereInput | boolean;
    delete?: Prisma.LedgerTransactionWhereInput | boolean;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerTransactionUpdateToOneWithWhereWithoutAllocationInput, Prisma.LedgerTransactionUpdateWithoutAllocationInput>, Prisma.LedgerTransactionUncheckedUpdateWithoutAllocationInput>;
};
export type LedgerTransactionCreateNestedOneWithoutEntriesInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedCreateWithoutEntriesInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutEntriesInput;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionUpdateOneRequiredWithoutEntriesNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedCreateWithoutEntriesInput>;
    connectOrCreate?: Prisma.LedgerTransactionCreateOrConnectWithoutEntriesInput;
    upsert?: Prisma.LedgerTransactionUpsertWithoutEntriesInput;
    connect?: Prisma.LedgerTransactionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerTransactionUpdateToOneWithWhereWithoutEntriesInput, Prisma.LedgerTransactionUpdateWithoutEntriesInput>, Prisma.LedgerTransactionUncheckedUpdateWithoutEntriesInput>;
};
export type LedgerTransactionCreateWithoutSplitExecutionInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    transfer?: Prisma.TransferCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUncheckedCreateWithoutSplitExecutionInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionCreateOrConnectWithoutSplitExecutionInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput>;
};
export type LedgerTransactionCreateManySplitExecutionInputEnvelope = {
    data: Prisma.LedgerTransactionCreateManySplitExecutionInput | Prisma.LedgerTransactionCreateManySplitExecutionInput[];
    skipDuplicates?: boolean;
};
export type LedgerTransactionUpsertWithWhereUniqueWithoutSplitExecutionInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedUpdateWithoutSplitExecutionInput>;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedCreateWithoutSplitExecutionInput>;
};
export type LedgerTransactionUpdateWithWhereUniqueWithoutSplitExecutionInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutSplitExecutionInput, Prisma.LedgerTransactionUncheckedUpdateWithoutSplitExecutionInput>;
};
export type LedgerTransactionUpdateManyWithWhereWithoutSplitExecutionInput = {
    where: Prisma.LedgerTransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateManyMutationInput, Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionInput>;
};
export type LedgerTransactionScalarWhereInput = {
    AND?: Prisma.LedgerTransactionScalarWhereInput | Prisma.LedgerTransactionScalarWhereInput[];
    OR?: Prisma.LedgerTransactionScalarWhereInput[];
    NOT?: Prisma.LedgerTransactionScalarWhereInput | Prisma.LedgerTransactionScalarWhereInput[];
    id?: Prisma.StringFilter<"LedgerTransaction"> | string;
    reference?: Prisma.StringFilter<"LedgerTransaction"> | string;
    idempotencyKey?: Prisma.StringFilter<"LedgerTransaction"> | string;
    description?: Prisma.StringFilter<"LedgerTransaction"> | string;
    currency?: Prisma.StringFilter<"LedgerTransaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerTransaction"> | Date | string;
    splitExecutionId?: Prisma.StringNullableFilter<"LedgerTransaction"> | string | null;
};
export type LedgerTransactionCreateWithoutTransferInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput;
    settledTransfer?: Prisma.TransferCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUncheckedCreateWithoutTransferInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
    settledTransfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionCreateOrConnectWithoutTransferInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutTransferInput>;
};
export type LedgerTransactionCreateWithoutSettledTransferInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUncheckedCreateWithoutSettledTransferInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionCreateOrConnectWithoutSettledTransferInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutSettledTransferInput>;
};
export type LedgerTransactionUpsertWithoutTransferInput = {
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutTransferInput, Prisma.LedgerTransactionUncheckedUpdateWithoutTransferInput>;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutTransferInput>;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionUpdateToOneWithWhereWithoutTransferInput = {
    where?: Prisma.LedgerTransactionWhereInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutTransferInput, Prisma.LedgerTransactionUncheckedUpdateWithoutTransferInput>;
};
export type LedgerTransactionUpdateWithoutTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput;
    settledTransfer?: Prisma.TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateWithoutTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    settledTransfer?: Prisma.TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUpsertWithoutSettledTransferInput = {
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedUpdateWithoutSettledTransferInput>;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedCreateWithoutSettledTransferInput>;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionUpdateToOneWithWhereWithoutSettledTransferInput = {
    where?: Prisma.LedgerTransactionWhereInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutSettledTransferInput, Prisma.LedgerTransactionUncheckedUpdateWithoutSettledTransferInput>;
};
export type LedgerTransactionUpdateWithoutSettledTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateWithoutSettledTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionCreateWithoutAllocationInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferCreateNestedOneWithoutSettlementLedgerTransactionInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionUncheckedCreateWithoutAllocationInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutTransactionInput;
};
export type LedgerTransactionCreateOrConnectWithoutAllocationInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedCreateWithoutAllocationInput>;
};
export type LedgerTransactionUpsertWithoutAllocationInput = {
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedUpdateWithoutAllocationInput>;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedCreateWithoutAllocationInput>;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionUpdateToOneWithWhereWithoutAllocationInput = {
    where?: Prisma.LedgerTransactionWhereInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutAllocationInput, Prisma.LedgerTransactionUncheckedUpdateWithoutAllocationInput>;
};
export type LedgerTransactionUpdateWithoutAllocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateWithoutAllocationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionCreateWithoutEntriesInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationCreateNestedOneWithoutLedgerTransactionInput;
};
export type LedgerTransactionUncheckedCreateWithoutEntriesInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
    splitExecutionId?: string | null;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutLedgerTransactionInput;
    settledTransfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSettlementLedgerTransactionInput;
    allocation?: Prisma.SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput;
};
export type LedgerTransactionCreateOrConnectWithoutEntriesInput = {
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedCreateWithoutEntriesInput>;
};
export type LedgerTransactionUpsertWithoutEntriesInput = {
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedUpdateWithoutEntriesInput>;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedCreateWithoutEntriesInput>;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type LedgerTransactionUpdateToOneWithWhereWithoutEntriesInput = {
    where?: Prisma.LedgerTransactionWhereInput;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateWithoutEntriesInput, Prisma.LedgerTransactionUncheckedUpdateWithoutEntriesInput>;
};
export type LedgerTransactionUpdateWithoutEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateWithoutEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecutionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
};
export type LedgerTransactionCreateManySplitExecutionInput = {
    id?: string;
    reference: string;
    idempotencyKey: string;
    description: string;
    currency: string;
    createdAt?: Date | string;
};
export type LedgerTransactionUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    settledTransfer?: Prisma.TransferUncheckedUpdateOneWithoutSettlementLedgerTransactionNestedInput;
    allocation?: Prisma.SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutTransactionNestedInput;
};
export type LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reference?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LedgerTransactionCountOutputType = {
    entries: number;
};
export type LedgerTransactionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    entries?: boolean | LedgerTransactionCountOutputTypeCountEntriesArgs;
};
export type LedgerTransactionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionCountOutputTypeSelect<ExtArgs> | null;
};
export type LedgerTransactionCountOutputTypeCountEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerEntryWhereInput;
};
export type LedgerTransactionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reference?: boolean;
    idempotencyKey?: boolean;
    description?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    splitExecutionId?: boolean;
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
    transfer?: boolean | Prisma.LedgerTransaction$transferArgs<ExtArgs>;
    settledTransfer?: boolean | Prisma.LedgerTransaction$settledTransferArgs<ExtArgs>;
    allocation?: boolean | Prisma.LedgerTransaction$allocationArgs<ExtArgs>;
    entries?: boolean | Prisma.LedgerTransaction$entriesArgs<ExtArgs>;
    _count?: boolean | Prisma.LedgerTransactionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerTransaction"]>;
export type LedgerTransactionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reference?: boolean;
    idempotencyKey?: boolean;
    description?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    splitExecutionId?: boolean;
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerTransaction"]>;
export type LedgerTransactionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reference?: boolean;
    idempotencyKey?: boolean;
    description?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    splitExecutionId?: boolean;
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerTransaction"]>;
export type LedgerTransactionSelectScalar = {
    id?: boolean;
    reference?: boolean;
    idempotencyKey?: boolean;
    description?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    splitExecutionId?: boolean;
};
export type LedgerTransactionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "reference" | "idempotencyKey" | "description" | "currency" | "createdAt" | "splitExecutionId", ExtArgs["result"]["ledgerTransaction"]>;
export type LedgerTransactionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
    transfer?: boolean | Prisma.LedgerTransaction$transferArgs<ExtArgs>;
    settledTransfer?: boolean | Prisma.LedgerTransaction$settledTransferArgs<ExtArgs>;
    allocation?: boolean | Prisma.LedgerTransaction$allocationArgs<ExtArgs>;
    entries?: boolean | Prisma.LedgerTransaction$entriesArgs<ExtArgs>;
    _count?: boolean | Prisma.LedgerTransactionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LedgerTransactionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
};
export type LedgerTransactionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    splitExecution?: boolean | Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>;
};
export type $LedgerTransactionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LedgerTransaction";
    objects: {
        splitExecution: Prisma.$SplitExecutionPayload<ExtArgs> | null;
        transfer: Prisma.$TransferPayload<ExtArgs> | null;
        settledTransfer: Prisma.$TransferPayload<ExtArgs> | null;
        allocation: Prisma.$SplitAllocationPayload<ExtArgs> | null;
        entries: Prisma.$LedgerEntryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        reference: string;
        idempotencyKey: string;
        description: string;
        currency: string;
        createdAt: Date;
        splitExecutionId: string | null;
    }, ExtArgs["result"]["ledgerTransaction"]>;
    composites: {};
};
export type LedgerTransactionGetPayload<S extends boolean | null | undefined | LedgerTransactionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload, S>;
export type LedgerTransactionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LedgerTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LedgerTransactionCountAggregateInputType | true;
};
export interface LedgerTransactionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LedgerTransaction'];
        meta: {
            name: 'LedgerTransaction';
        };
    };
    findUnique<T extends LedgerTransactionFindUniqueArgs>(args: Prisma.SelectSubset<T, LedgerTransactionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LedgerTransactionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LedgerTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LedgerTransactionFindFirstArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionFindFirstArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LedgerTransactionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LedgerTransactionFindManyArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LedgerTransactionCreateArgs>(args: Prisma.SelectSubset<T, LedgerTransactionCreateArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LedgerTransactionCreateManyArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LedgerTransactionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LedgerTransactionDeleteArgs>(args: Prisma.SelectSubset<T, LedgerTransactionDeleteArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LedgerTransactionUpdateArgs>(args: Prisma.SelectSubset<T, LedgerTransactionUpdateArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LedgerTransactionDeleteManyArgs>(args?: Prisma.SelectSubset<T, LedgerTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LedgerTransactionUpdateManyArgs>(args: Prisma.SelectSubset<T, LedgerTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LedgerTransactionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LedgerTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LedgerTransactionUpsertArgs>(args: Prisma.SelectSubset<T, LedgerTransactionUpsertArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LedgerTransactionCountArgs>(args?: Prisma.Subset<T, LedgerTransactionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LedgerTransactionCountAggregateOutputType> : number>;
    aggregate<T extends LedgerTransactionAggregateArgs>(args: Prisma.Subset<T, LedgerTransactionAggregateArgs>): Prisma.PrismaPromise<GetLedgerTransactionAggregateType<T>>;
    groupBy<T extends LedgerTransactionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LedgerTransactionGroupByArgs['orderBy'];
    } : {
        orderBy?: LedgerTransactionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LedgerTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLedgerTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LedgerTransactionFieldRefs;
}
export interface Prisma__LedgerTransactionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    splitExecution<T extends Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerTransaction$splitExecutionArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    transfer<T extends Prisma.LedgerTransaction$transferArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerTransaction$transferArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    settledTransfer<T extends Prisma.LedgerTransaction$settledTransferArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerTransaction$settledTransferArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    allocation<T extends Prisma.LedgerTransaction$allocationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerTransaction$allocationArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    entries<T extends Prisma.LedgerTransaction$entriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerTransaction$entriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LedgerTransactionFieldRefs {
    readonly id: Prisma.FieldRef<"LedgerTransaction", 'String'>;
    readonly reference: Prisma.FieldRef<"LedgerTransaction", 'String'>;
    readonly idempotencyKey: Prisma.FieldRef<"LedgerTransaction", 'String'>;
    readonly description: Prisma.FieldRef<"LedgerTransaction", 'String'>;
    readonly currency: Prisma.FieldRef<"LedgerTransaction", 'String'>;
    readonly createdAt: Prisma.FieldRef<"LedgerTransaction", 'DateTime'>;
    readonly splitExecutionId: Prisma.FieldRef<"LedgerTransaction", 'String'>;
}
export type LedgerTransactionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
    orderBy?: Prisma.LedgerTransactionOrderByWithRelationInput | Prisma.LedgerTransactionOrderByWithRelationInput[];
    cursor?: Prisma.LedgerTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerTransactionScalarFieldEnum | Prisma.LedgerTransactionScalarFieldEnum[];
};
export type LedgerTransactionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
    orderBy?: Prisma.LedgerTransactionOrderByWithRelationInput | Prisma.LedgerTransactionOrderByWithRelationInput[];
    cursor?: Prisma.LedgerTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerTransactionScalarFieldEnum | Prisma.LedgerTransactionScalarFieldEnum[];
};
export type LedgerTransactionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
    orderBy?: Prisma.LedgerTransactionOrderByWithRelationInput | Prisma.LedgerTransactionOrderByWithRelationInput[];
    cursor?: Prisma.LedgerTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerTransactionScalarFieldEnum | Prisma.LedgerTransactionScalarFieldEnum[];
};
export type LedgerTransactionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerTransactionCreateInput, Prisma.LedgerTransactionUncheckedCreateInput>;
};
export type LedgerTransactionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LedgerTransactionCreateManyInput | Prisma.LedgerTransactionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LedgerTransactionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    data: Prisma.LedgerTransactionCreateManyInput | Prisma.LedgerTransactionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LedgerTransactionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LedgerTransactionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateInput, Prisma.LedgerTransactionUncheckedUpdateInput>;
    where: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateManyMutationInput, Prisma.LedgerTransactionUncheckedUpdateManyInput>;
    where?: Prisma.LedgerTransactionWhereInput;
    limit?: number;
};
export type LedgerTransactionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerTransactionUpdateManyMutationInput, Prisma.LedgerTransactionUncheckedUpdateManyInput>;
    where?: Prisma.LedgerTransactionWhereInput;
    limit?: number;
    include?: Prisma.LedgerTransactionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LedgerTransactionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where: Prisma.LedgerTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerTransactionCreateInput, Prisma.LedgerTransactionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LedgerTransactionUpdateInput, Prisma.LedgerTransactionUncheckedUpdateInput>;
};
export type LedgerTransactionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where: Prisma.LedgerTransactionWhereUniqueInput;
};
export type LedgerTransactionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerTransactionWhereInput;
    limit?: number;
};
export type LedgerTransaction$splitExecutionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
};
export type LedgerTransaction$transferArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
};
export type LedgerTransaction$settledTransferArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
};
export type LedgerTransaction$allocationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where?: Prisma.SplitAllocationWhereInput;
};
export type LedgerTransaction$entriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerEntrySelect<ExtArgs> | null;
    omit?: Prisma.LedgerEntryOmit<ExtArgs> | null;
    include?: Prisma.LedgerEntryInclude<ExtArgs> | null;
    where?: Prisma.LedgerEntryWhereInput;
    orderBy?: Prisma.LedgerEntryOrderByWithRelationInput | Prisma.LedgerEntryOrderByWithRelationInput[];
    cursor?: Prisma.LedgerEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerEntryScalarFieldEnum | Prisma.LedgerEntryScalarFieldEnum[];
};
export type LedgerTransactionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
};
