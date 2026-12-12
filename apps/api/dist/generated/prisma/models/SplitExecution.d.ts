import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SplitExecutionModel = runtime.Types.Result.DefaultSelection<Prisma.$SplitExecutionPayload>;
export type AggregateSplitExecution = {
    _count: SplitExecutionCountAggregateOutputType | null;
    _avg: SplitExecutionAvgAggregateOutputType | null;
    _sum: SplitExecutionSumAggregateOutputType | null;
    _min: SplitExecutionMinAggregateOutputType | null;
    _max: SplitExecutionMaxAggregateOutputType | null;
};
export type SplitExecutionAvgAggregateOutputType = {
    salaryAmountMinor: number | null;
    allocatedMinor: number | null;
    remainingMinor: number | null;
};
export type SplitExecutionSumAggregateOutputType = {
    salaryAmountMinor: bigint | null;
    allocatedMinor: bigint | null;
    remainingMinor: bigint | null;
};
export type SplitExecutionMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    salaryReceiptId: string | null;
    idempotencyKey: string | null;
    status: $Enums.SplitExecutionStatus | null;
    salaryAmountMinor: bigint | null;
    allocatedMinor: bigint | null;
    remainingMinor: bigint | null;
    currency: string | null;
    trigger: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
};
export type SplitExecutionMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    salaryReceiptId: string | null;
    idempotencyKey: string | null;
    status: $Enums.SplitExecutionStatus | null;
    salaryAmountMinor: bigint | null;
    allocatedMinor: bigint | null;
    remainingMinor: bigint | null;
    currency: string | null;
    trigger: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
};
export type SplitExecutionCountAggregateOutputType = {
    id: number;
    userId: number;
    salaryReceiptId: number;
    idempotencyKey: number;
    status: number;
    salaryAmountMinor: number;
    allocatedMinor: number;
    remainingMinor: number;
    currency: number;
    trigger: number;
    startedAt: number;
    completedAt: number;
    _all: number;
};
export type SplitExecutionAvgAggregateInputType = {
    salaryAmountMinor?: true;
    allocatedMinor?: true;
    remainingMinor?: true;
};
export type SplitExecutionSumAggregateInputType = {
    salaryAmountMinor?: true;
    allocatedMinor?: true;
    remainingMinor?: true;
};
export type SplitExecutionMinAggregateInputType = {
    id?: true;
    userId?: true;
    salaryReceiptId?: true;
    idempotencyKey?: true;
    status?: true;
    salaryAmountMinor?: true;
    allocatedMinor?: true;
    remainingMinor?: true;
    currency?: true;
    trigger?: true;
    startedAt?: true;
    completedAt?: true;
};
export type SplitExecutionMaxAggregateInputType = {
    id?: true;
    userId?: true;
    salaryReceiptId?: true;
    idempotencyKey?: true;
    status?: true;
    salaryAmountMinor?: true;
    allocatedMinor?: true;
    remainingMinor?: true;
    currency?: true;
    trigger?: true;
    startedAt?: true;
    completedAt?: true;
};
export type SplitExecutionCountAggregateInputType = {
    id?: true;
    userId?: true;
    salaryReceiptId?: true;
    idempotencyKey?: true;
    status?: true;
    salaryAmountMinor?: true;
    allocatedMinor?: true;
    remainingMinor?: true;
    currency?: true;
    trigger?: true;
    startedAt?: true;
    completedAt?: true;
    _all?: true;
};
export type SplitExecutionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitExecutionWhereInput;
    orderBy?: Prisma.SplitExecutionOrderByWithRelationInput | Prisma.SplitExecutionOrderByWithRelationInput[];
    cursor?: Prisma.SplitExecutionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SplitExecutionCountAggregateInputType;
    _avg?: SplitExecutionAvgAggregateInputType;
    _sum?: SplitExecutionSumAggregateInputType;
    _min?: SplitExecutionMinAggregateInputType;
    _max?: SplitExecutionMaxAggregateInputType;
};
export type GetSplitExecutionAggregateType<T extends SplitExecutionAggregateArgs> = {
    [P in keyof T & keyof AggregateSplitExecution]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSplitExecution[P]> : Prisma.GetScalarType<T[P], AggregateSplitExecution[P]>;
};
export type SplitExecutionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitExecutionWhereInput;
    orderBy?: Prisma.SplitExecutionOrderByWithAggregationInput | Prisma.SplitExecutionOrderByWithAggregationInput[];
    by: Prisma.SplitExecutionScalarFieldEnum[] | Prisma.SplitExecutionScalarFieldEnum;
    having?: Prisma.SplitExecutionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SplitExecutionCountAggregateInputType | true;
    _avg?: SplitExecutionAvgAggregateInputType;
    _sum?: SplitExecutionSumAggregateInputType;
    _min?: SplitExecutionMinAggregateInputType;
    _max?: SplitExecutionMaxAggregateInputType;
};
export type SplitExecutionGroupByOutputType = {
    id: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint;
    allocatedMinor: bigint;
    remainingMinor: bigint;
    currency: string;
    trigger: string;
    startedAt: Date;
    completedAt: Date | null;
    _count: SplitExecutionCountAggregateOutputType | null;
    _avg: SplitExecutionAvgAggregateOutputType | null;
    _sum: SplitExecutionSumAggregateOutputType | null;
    _min: SplitExecutionMinAggregateOutputType | null;
    _max: SplitExecutionMaxAggregateOutputType | null;
};
export type GetSplitExecutionGroupByPayload<T extends SplitExecutionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SplitExecutionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SplitExecutionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SplitExecutionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SplitExecutionGroupByOutputType[P]>;
}>>;
export type SplitExecutionWhereInput = {
    AND?: Prisma.SplitExecutionWhereInput | Prisma.SplitExecutionWhereInput[];
    OR?: Prisma.SplitExecutionWhereInput[];
    NOT?: Prisma.SplitExecutionWhereInput | Prisma.SplitExecutionWhereInput[];
    id?: Prisma.StringFilter<"SplitExecution"> | string;
    userId?: Prisma.StringFilter<"SplitExecution"> | string;
    salaryReceiptId?: Prisma.StringFilter<"SplitExecution"> | string;
    idempotencyKey?: Prisma.StringFilter<"SplitExecution"> | string;
    status?: Prisma.EnumSplitExecutionStatusFilter<"SplitExecution"> | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    remainingMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    currency?: Prisma.StringFilter<"SplitExecution"> | string;
    trigger?: Prisma.StringFilter<"SplitExecution"> | string;
    startedAt?: Prisma.DateTimeFilter<"SplitExecution"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"SplitExecution"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    salaryReceipt?: Prisma.XOR<Prisma.SalaryReceiptScalarRelationFilter, Prisma.SalaryReceiptWhereInput>;
    transfers?: Prisma.TransferListRelationFilter;
    ledgerTransactions?: Prisma.LedgerTransactionListRelationFilter;
    allocations?: Prisma.SplitAllocationListRelationFilter;
};
export type SplitExecutionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    salaryReceiptId?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    trigger?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    salaryReceipt?: Prisma.SalaryReceiptOrderByWithRelationInput;
    transfers?: Prisma.TransferOrderByRelationAggregateInput;
    ledgerTransactions?: Prisma.LedgerTransactionOrderByRelationAggregateInput;
    allocations?: Prisma.SplitAllocationOrderByRelationAggregateInput;
};
export type SplitExecutionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    salaryReceiptId?: string;
    idempotencyKey?: string;
    AND?: Prisma.SplitExecutionWhereInput | Prisma.SplitExecutionWhereInput[];
    OR?: Prisma.SplitExecutionWhereInput[];
    NOT?: Prisma.SplitExecutionWhereInput | Prisma.SplitExecutionWhereInput[];
    userId?: Prisma.StringFilter<"SplitExecution"> | string;
    status?: Prisma.EnumSplitExecutionStatusFilter<"SplitExecution"> | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    remainingMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    currency?: Prisma.StringFilter<"SplitExecution"> | string;
    trigger?: Prisma.StringFilter<"SplitExecution"> | string;
    startedAt?: Prisma.DateTimeFilter<"SplitExecution"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"SplitExecution"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    salaryReceipt?: Prisma.XOR<Prisma.SalaryReceiptScalarRelationFilter, Prisma.SalaryReceiptWhereInput>;
    transfers?: Prisma.TransferListRelationFilter;
    ledgerTransactions?: Prisma.LedgerTransactionListRelationFilter;
    allocations?: Prisma.SplitAllocationListRelationFilter;
}, "id" | "salaryReceiptId" | "idempotencyKey">;
export type SplitExecutionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    salaryReceiptId?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    trigger?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.SplitExecutionCountOrderByAggregateInput;
    _avg?: Prisma.SplitExecutionAvgOrderByAggregateInput;
    _max?: Prisma.SplitExecutionMaxOrderByAggregateInput;
    _min?: Prisma.SplitExecutionMinOrderByAggregateInput;
    _sum?: Prisma.SplitExecutionSumOrderByAggregateInput;
};
export type SplitExecutionScalarWhereWithAggregatesInput = {
    AND?: Prisma.SplitExecutionScalarWhereWithAggregatesInput | Prisma.SplitExecutionScalarWhereWithAggregatesInput[];
    OR?: Prisma.SplitExecutionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SplitExecutionScalarWhereWithAggregatesInput | Prisma.SplitExecutionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    salaryReceiptId?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    idempotencyKey?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    status?: Prisma.EnumSplitExecutionStatusWithAggregatesFilter<"SplitExecution"> | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntWithAggregatesFilter<"SplitExecution"> | bigint | number;
    allocatedMinor?: Prisma.BigIntWithAggregatesFilter<"SplitExecution"> | bigint | number;
    remainingMinor?: Prisma.BigIntWithAggregatesFilter<"SplitExecution"> | bigint | number;
    currency?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    trigger?: Prisma.StringWithAggregatesFilter<"SplitExecution"> | string;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"SplitExecution"> | Date | string;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"SplitExecution"> | Date | string | null;
};
export type SplitExecutionCreateInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutSplitExecutionsInput;
    salaryReceipt: Prisma.SalaryReceiptCreateNestedOneWithoutSplitExecutionInput;
    transfers?: Prisma.TransferCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUncheckedCreateInput = {
    id?: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    transfers?: Prisma.TransferUncheckedCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitExecutionsNestedInput;
    salaryReceipt?: Prisma.SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput;
    transfers?: Prisma.TransferUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    transfers?: Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionCreateManyInput = {
    id?: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type SplitExecutionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SplitExecutionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SplitExecutionListRelationFilter = {
    every?: Prisma.SplitExecutionWhereInput;
    some?: Prisma.SplitExecutionWhereInput;
    none?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SplitExecutionNullableScalarRelationFilter = {
    is?: Prisma.SplitExecutionWhereInput | null;
    isNot?: Prisma.SplitExecutionWhereInput | null;
};
export type SplitExecutionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    salaryReceiptId?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    trigger?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type SplitExecutionAvgOrderByAggregateInput = {
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
};
export type SplitExecutionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    salaryReceiptId?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    trigger?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type SplitExecutionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    salaryReceiptId?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    trigger?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type SplitExecutionSumOrderByAggregateInput = {
    salaryAmountMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    remainingMinor?: Prisma.SortOrder;
};
export type SplitExecutionScalarRelationFilter = {
    is?: Prisma.SplitExecutionWhereInput;
    isNot?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput> | Prisma.SplitExecutionCreateWithoutUserInput[] | Prisma.SplitExecutionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutUserInput | Prisma.SplitExecutionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SplitExecutionCreateManyUserInputEnvelope;
    connect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
};
export type SplitExecutionUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput> | Prisma.SplitExecutionCreateWithoutUserInput[] | Prisma.SplitExecutionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutUserInput | Prisma.SplitExecutionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SplitExecutionCreateManyUserInputEnvelope;
    connect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
};
export type SplitExecutionUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput> | Prisma.SplitExecutionCreateWithoutUserInput[] | Prisma.SplitExecutionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutUserInput | Prisma.SplitExecutionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SplitExecutionUpsertWithWhereUniqueWithoutUserInput | Prisma.SplitExecutionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SplitExecutionCreateManyUserInputEnvelope;
    set?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    disconnect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    delete?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    connect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    update?: Prisma.SplitExecutionUpdateWithWhereUniqueWithoutUserInput | Prisma.SplitExecutionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SplitExecutionUpdateManyWithWhereWithoutUserInput | Prisma.SplitExecutionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SplitExecutionScalarWhereInput | Prisma.SplitExecutionScalarWhereInput[];
};
export type SplitExecutionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput> | Prisma.SplitExecutionCreateWithoutUserInput[] | Prisma.SplitExecutionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutUserInput | Prisma.SplitExecutionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SplitExecutionUpsertWithWhereUniqueWithoutUserInput | Prisma.SplitExecutionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SplitExecutionCreateManyUserInputEnvelope;
    set?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    disconnect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    delete?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    connect?: Prisma.SplitExecutionWhereUniqueInput | Prisma.SplitExecutionWhereUniqueInput[];
    update?: Prisma.SplitExecutionUpdateWithWhereUniqueWithoutUserInput | Prisma.SplitExecutionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SplitExecutionUpdateManyWithWhereWithoutUserInput | Prisma.SplitExecutionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SplitExecutionScalarWhereInput | Prisma.SplitExecutionScalarWhereInput[];
};
export type SplitExecutionCreateNestedOneWithoutSalaryReceiptInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutSalaryReceiptInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUncheckedCreateNestedOneWithoutSalaryReceiptInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutSalaryReceiptInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUpdateOneWithoutSalaryReceiptNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutSalaryReceiptInput;
    upsert?: Prisma.SplitExecutionUpsertWithoutSalaryReceiptInput;
    disconnect?: Prisma.SplitExecutionWhereInput | boolean;
    delete?: Prisma.SplitExecutionWhereInput | boolean;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitExecutionUpdateToOneWithWhereWithoutSalaryReceiptInput, Prisma.SplitExecutionUpdateWithoutSalaryReceiptInput>, Prisma.SplitExecutionUncheckedUpdateWithoutSalaryReceiptInput>;
};
export type SplitExecutionUncheckedUpdateOneWithoutSalaryReceiptNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutSalaryReceiptInput;
    upsert?: Prisma.SplitExecutionUpsertWithoutSalaryReceiptInput;
    disconnect?: Prisma.SplitExecutionWhereInput | boolean;
    delete?: Prisma.SplitExecutionWhereInput | boolean;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitExecutionUpdateToOneWithWhereWithoutSalaryReceiptInput, Prisma.SplitExecutionUpdateWithoutSalaryReceiptInput>, Prisma.SplitExecutionUncheckedUpdateWithoutSalaryReceiptInput>;
};
export type EnumSplitExecutionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SplitExecutionStatus;
};
export type SplitExecutionCreateNestedOneWithoutTransfersInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutTransfersInput, Prisma.SplitExecutionUncheckedCreateWithoutTransfersInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutTransfersInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUpdateOneWithoutTransfersNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutTransfersInput, Prisma.SplitExecutionUncheckedCreateWithoutTransfersInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutTransfersInput;
    upsert?: Prisma.SplitExecutionUpsertWithoutTransfersInput;
    disconnect?: Prisma.SplitExecutionWhereInput | boolean;
    delete?: Prisma.SplitExecutionWhereInput | boolean;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitExecutionUpdateToOneWithWhereWithoutTransfersInput, Prisma.SplitExecutionUpdateWithoutTransfersInput>, Prisma.SplitExecutionUncheckedUpdateWithoutTransfersInput>;
};
export type SplitExecutionCreateNestedOneWithoutLedgerTransactionsInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedCreateWithoutLedgerTransactionsInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutLedgerTransactionsInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUpdateOneWithoutLedgerTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedCreateWithoutLedgerTransactionsInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutLedgerTransactionsInput;
    upsert?: Prisma.SplitExecutionUpsertWithoutLedgerTransactionsInput;
    disconnect?: Prisma.SplitExecutionWhereInput | boolean;
    delete?: Prisma.SplitExecutionWhereInput | boolean;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitExecutionUpdateToOneWithWhereWithoutLedgerTransactionsInput, Prisma.SplitExecutionUpdateWithoutLedgerTransactionsInput>, Prisma.SplitExecutionUncheckedUpdateWithoutLedgerTransactionsInput>;
};
export type SplitExecutionCreateNestedOneWithoutAllocationsInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedCreateWithoutAllocationsInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutAllocationsInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: Prisma.XOR<Prisma.SplitExecutionCreateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedCreateWithoutAllocationsInput>;
    connectOrCreate?: Prisma.SplitExecutionCreateOrConnectWithoutAllocationsInput;
    upsert?: Prisma.SplitExecutionUpsertWithoutAllocationsInput;
    connect?: Prisma.SplitExecutionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitExecutionUpdateToOneWithWhereWithoutAllocationsInput, Prisma.SplitExecutionUpdateWithoutAllocationsInput>, Prisma.SplitExecutionUncheckedUpdateWithoutAllocationsInput>;
};
export type SplitExecutionCreateWithoutUserInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    salaryReceipt: Prisma.SalaryReceiptCreateNestedOneWithoutSplitExecutionInput;
    transfers?: Prisma.TransferCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUncheckedCreateWithoutUserInput = {
    id?: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    transfers?: Prisma.TransferUncheckedCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionCreateOrConnectWithoutUserInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput>;
};
export type SplitExecutionCreateManyUserInputEnvelope = {
    data: Prisma.SplitExecutionCreateManyUserInput | Prisma.SplitExecutionCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SplitExecutionUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutUserInput, Prisma.SplitExecutionUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutUserInput, Prisma.SplitExecutionUncheckedCreateWithoutUserInput>;
};
export type SplitExecutionUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutUserInput, Prisma.SplitExecutionUncheckedUpdateWithoutUserInput>;
};
export type SplitExecutionUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SplitExecutionScalarWhereInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateManyMutationInput, Prisma.SplitExecutionUncheckedUpdateManyWithoutUserInput>;
};
export type SplitExecutionScalarWhereInput = {
    AND?: Prisma.SplitExecutionScalarWhereInput | Prisma.SplitExecutionScalarWhereInput[];
    OR?: Prisma.SplitExecutionScalarWhereInput[];
    NOT?: Prisma.SplitExecutionScalarWhereInput | Prisma.SplitExecutionScalarWhereInput[];
    id?: Prisma.StringFilter<"SplitExecution"> | string;
    userId?: Prisma.StringFilter<"SplitExecution"> | string;
    salaryReceiptId?: Prisma.StringFilter<"SplitExecution"> | string;
    idempotencyKey?: Prisma.StringFilter<"SplitExecution"> | string;
    status?: Prisma.EnumSplitExecutionStatusFilter<"SplitExecution"> | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    remainingMinor?: Prisma.BigIntFilter<"SplitExecution"> | bigint | number;
    currency?: Prisma.StringFilter<"SplitExecution"> | string;
    trigger?: Prisma.StringFilter<"SplitExecution"> | string;
    startedAt?: Prisma.DateTimeFilter<"SplitExecution"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"SplitExecution"> | Date | string | null;
};
export type SplitExecutionCreateWithoutSalaryReceiptInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutSplitExecutionsInput;
    transfers?: Prisma.TransferCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUncheckedCreateWithoutSalaryReceiptInput = {
    id?: string;
    userId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    transfers?: Prisma.TransferUncheckedCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionCreateOrConnectWithoutSalaryReceiptInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
};
export type SplitExecutionUpsertWithoutSalaryReceiptInput = {
    update: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedUpdateWithoutSalaryReceiptInput>;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedCreateWithoutSalaryReceiptInput>;
    where?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionUpdateToOneWithWhereWithoutSalaryReceiptInput = {
    where?: Prisma.SplitExecutionWhereInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutSalaryReceiptInput, Prisma.SplitExecutionUncheckedUpdateWithoutSalaryReceiptInput>;
};
export type SplitExecutionUpdateWithoutSalaryReceiptInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitExecutionsNestedInput;
    transfers?: Prisma.TransferUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateWithoutSalaryReceiptInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    transfers?: Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionCreateWithoutTransfersInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutSplitExecutionsInput;
    salaryReceipt: Prisma.SalaryReceiptCreateNestedOneWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUncheckedCreateWithoutTransfersInput = {
    id?: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionCreateOrConnectWithoutTransfersInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutTransfersInput, Prisma.SplitExecutionUncheckedCreateWithoutTransfersInput>;
};
export type SplitExecutionUpsertWithoutTransfersInput = {
    update: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutTransfersInput, Prisma.SplitExecutionUncheckedUpdateWithoutTransfersInput>;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutTransfersInput, Prisma.SplitExecutionUncheckedCreateWithoutTransfersInput>;
    where?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionUpdateToOneWithWhereWithoutTransfersInput = {
    where?: Prisma.SplitExecutionWhereInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutTransfersInput, Prisma.SplitExecutionUncheckedUpdateWithoutTransfersInput>;
};
export type SplitExecutionUpdateWithoutTransfersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitExecutionsNestedInput;
    salaryReceipt?: Prisma.SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateWithoutTransfersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionCreateWithoutLedgerTransactionsInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutSplitExecutionsInput;
    salaryReceipt: Prisma.SalaryReceiptCreateNestedOneWithoutSplitExecutionInput;
    transfers?: Prisma.TransferCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionUncheckedCreateWithoutLedgerTransactionsInput = {
    id?: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    transfers?: Prisma.TransferUncheckedCreateNestedManyWithoutSplitExecutionInput;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput;
};
export type SplitExecutionCreateOrConnectWithoutLedgerTransactionsInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedCreateWithoutLedgerTransactionsInput>;
};
export type SplitExecutionUpsertWithoutLedgerTransactionsInput = {
    update: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedUpdateWithoutLedgerTransactionsInput>;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedCreateWithoutLedgerTransactionsInput>;
    where?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionUpdateToOneWithWhereWithoutLedgerTransactionsInput = {
    where?: Prisma.SplitExecutionWhereInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutLedgerTransactionsInput, Prisma.SplitExecutionUncheckedUpdateWithoutLedgerTransactionsInput>;
};
export type SplitExecutionUpdateWithoutLedgerTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitExecutionsNestedInput;
    salaryReceipt?: Prisma.SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput;
    transfers?: Prisma.TransferUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateWithoutLedgerTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    transfers?: Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionCreateWithoutAllocationsInput = {
    id?: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutSplitExecutionsInput;
    salaryReceipt: Prisma.SalaryReceiptCreateNestedOneWithoutSplitExecutionInput;
    transfers?: Prisma.TransferCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionCreateNestedManyWithoutSplitExecutionInput;
};
export type SplitExecutionUncheckedCreateWithoutAllocationsInput = {
    id?: string;
    userId: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
    transfers?: Prisma.TransferUncheckedCreateNestedManyWithoutSplitExecutionInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedCreateNestedManyWithoutSplitExecutionInput;
};
export type SplitExecutionCreateOrConnectWithoutAllocationsInput = {
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedCreateWithoutAllocationsInput>;
};
export type SplitExecutionUpsertWithoutAllocationsInput = {
    update: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedUpdateWithoutAllocationsInput>;
    create: Prisma.XOR<Prisma.SplitExecutionCreateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedCreateWithoutAllocationsInput>;
    where?: Prisma.SplitExecutionWhereInput;
};
export type SplitExecutionUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: Prisma.SplitExecutionWhereInput;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateWithoutAllocationsInput, Prisma.SplitExecutionUncheckedUpdateWithoutAllocationsInput>;
};
export type SplitExecutionUpdateWithoutAllocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitExecutionsNestedInput;
    salaryReceipt?: Prisma.SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput;
    transfers?: Prisma.TransferUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateWithoutAllocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    transfers?: Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput;
};
export type SplitExecutionCreateManyUserInput = {
    id?: string;
    salaryReceiptId: string;
    idempotencyKey: string;
    status?: $Enums.SplitExecutionStatus;
    salaryAmountMinor: bigint | number;
    allocatedMinor?: bigint | number;
    remainingMinor: bigint | number;
    currency: string;
    trigger: string;
    startedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type SplitExecutionUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    salaryReceipt?: Prisma.SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput;
    transfers?: Prisma.TransferUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    transfers?: Prisma.TransferUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    ledgerTransactions?: Prisma.LedgerTransactionUncheckedUpdateManyWithoutSplitExecutionNestedInput;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput;
};
export type SplitExecutionUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryReceiptId?: Prisma.StringFieldUpdateOperationsInput | string;
    idempotencyKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumSplitExecutionStatusFieldUpdateOperationsInput | $Enums.SplitExecutionStatus;
    salaryAmountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    remainingMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    trigger?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SplitExecutionCountOutputType = {
    transfers: number;
    ledgerTransactions: number;
    allocations: number;
};
export type SplitExecutionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    transfers?: boolean | SplitExecutionCountOutputTypeCountTransfersArgs;
    ledgerTransactions?: boolean | SplitExecutionCountOutputTypeCountLedgerTransactionsArgs;
    allocations?: boolean | SplitExecutionCountOutputTypeCountAllocationsArgs;
};
export type SplitExecutionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionCountOutputTypeSelect<ExtArgs> | null;
};
export type SplitExecutionCountOutputTypeCountTransfersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransferWhereInput;
};
export type SplitExecutionCountOutputTypeCountLedgerTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerTransactionWhereInput;
};
export type SplitExecutionCountOutputTypeCountAllocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitAllocationWhereInput;
};
export type SplitExecutionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    salaryReceiptId?: boolean;
    idempotencyKey?: boolean;
    status?: boolean;
    salaryAmountMinor?: boolean;
    allocatedMinor?: boolean;
    remainingMinor?: boolean;
    currency?: boolean;
    trigger?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
    transfers?: boolean | Prisma.SplitExecution$transfersArgs<ExtArgs>;
    ledgerTransactions?: boolean | Prisma.SplitExecution$ledgerTransactionsArgs<ExtArgs>;
    allocations?: boolean | Prisma.SplitExecution$allocationsArgs<ExtArgs>;
    _count?: boolean | Prisma.SplitExecutionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["splitExecution"]>;
export type SplitExecutionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    salaryReceiptId?: boolean;
    idempotencyKey?: boolean;
    status?: boolean;
    salaryAmountMinor?: boolean;
    allocatedMinor?: boolean;
    remainingMinor?: boolean;
    currency?: boolean;
    trigger?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["splitExecution"]>;
export type SplitExecutionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    salaryReceiptId?: boolean;
    idempotencyKey?: boolean;
    status?: boolean;
    salaryAmountMinor?: boolean;
    allocatedMinor?: boolean;
    remainingMinor?: boolean;
    currency?: boolean;
    trigger?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["splitExecution"]>;
export type SplitExecutionSelectScalar = {
    id?: boolean;
    userId?: boolean;
    salaryReceiptId?: boolean;
    idempotencyKey?: boolean;
    status?: boolean;
    salaryAmountMinor?: boolean;
    allocatedMinor?: boolean;
    remainingMinor?: boolean;
    currency?: boolean;
    trigger?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
};
export type SplitExecutionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "salaryReceiptId" | "idempotencyKey" | "status" | "salaryAmountMinor" | "allocatedMinor" | "remainingMinor" | "currency" | "trigger" | "startedAt" | "completedAt", ExtArgs["result"]["splitExecution"]>;
export type SplitExecutionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
    transfers?: boolean | Prisma.SplitExecution$transfersArgs<ExtArgs>;
    ledgerTransactions?: boolean | Prisma.SplitExecution$ledgerTransactionsArgs<ExtArgs>;
    allocations?: boolean | Prisma.SplitExecution$allocationsArgs<ExtArgs>;
    _count?: boolean | Prisma.SplitExecutionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SplitExecutionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
};
export type SplitExecutionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipt?: boolean | Prisma.SalaryReceiptDefaultArgs<ExtArgs>;
};
export type $SplitExecutionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SplitExecution";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        salaryReceipt: Prisma.$SalaryReceiptPayload<ExtArgs>;
        transfers: Prisma.$TransferPayload<ExtArgs>[];
        ledgerTransactions: Prisma.$LedgerTransactionPayload<ExtArgs>[];
        allocations: Prisma.$SplitAllocationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        salaryReceiptId: string;
        idempotencyKey: string;
        status: $Enums.SplitExecutionStatus;
        salaryAmountMinor: bigint;
        allocatedMinor: bigint;
        remainingMinor: bigint;
        currency: string;
        trigger: string;
        startedAt: Date;
        completedAt: Date | null;
    }, ExtArgs["result"]["splitExecution"]>;
    composites: {};
};
export type SplitExecutionGetPayload<S extends boolean | null | undefined | SplitExecutionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload, S>;
export type SplitExecutionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SplitExecutionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SplitExecutionCountAggregateInputType | true;
};
export interface SplitExecutionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SplitExecution'];
        meta: {
            name: 'SplitExecution';
        };
    };
    findUnique<T extends SplitExecutionFindUniqueArgs>(args: Prisma.SelectSubset<T, SplitExecutionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SplitExecutionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SplitExecutionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SplitExecutionFindFirstArgs>(args?: Prisma.SelectSubset<T, SplitExecutionFindFirstArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SplitExecutionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SplitExecutionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SplitExecutionFindManyArgs>(args?: Prisma.SelectSubset<T, SplitExecutionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SplitExecutionCreateArgs>(args: Prisma.SelectSubset<T, SplitExecutionCreateArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SplitExecutionCreateManyArgs>(args?: Prisma.SelectSubset<T, SplitExecutionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SplitExecutionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SplitExecutionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SplitExecutionDeleteArgs>(args: Prisma.SelectSubset<T, SplitExecutionDeleteArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SplitExecutionUpdateArgs>(args: Prisma.SelectSubset<T, SplitExecutionUpdateArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SplitExecutionDeleteManyArgs>(args?: Prisma.SelectSubset<T, SplitExecutionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SplitExecutionUpdateManyArgs>(args: Prisma.SelectSubset<T, SplitExecutionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SplitExecutionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SplitExecutionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SplitExecutionUpsertArgs>(args: Prisma.SelectSubset<T, SplitExecutionUpsertArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SplitExecutionCountArgs>(args?: Prisma.Subset<T, SplitExecutionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SplitExecutionCountAggregateOutputType> : number>;
    aggregate<T extends SplitExecutionAggregateArgs>(args: Prisma.Subset<T, SplitExecutionAggregateArgs>): Prisma.PrismaPromise<GetSplitExecutionAggregateType<T>>;
    groupBy<T extends SplitExecutionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SplitExecutionGroupByArgs['orderBy'];
    } : {
        orderBy?: SplitExecutionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SplitExecutionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSplitExecutionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SplitExecutionFieldRefs;
}
export interface Prisma__SplitExecutionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    salaryReceipt<T extends Prisma.SalaryReceiptDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryReceiptDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    transfers<T extends Prisma.SplitExecution$transfersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitExecution$transfersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ledgerTransactions<T extends Prisma.SplitExecution$ledgerTransactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitExecution$ledgerTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    allocations<T extends Prisma.SplitExecution$allocationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitExecution$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SplitExecutionFieldRefs {
    readonly id: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly userId: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly salaryReceiptId: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly idempotencyKey: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly status: Prisma.FieldRef<"SplitExecution", 'SplitExecutionStatus'>;
    readonly salaryAmountMinor: Prisma.FieldRef<"SplitExecution", 'BigInt'>;
    readonly allocatedMinor: Prisma.FieldRef<"SplitExecution", 'BigInt'>;
    readonly remainingMinor: Prisma.FieldRef<"SplitExecution", 'BigInt'>;
    readonly currency: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly trigger: Prisma.FieldRef<"SplitExecution", 'String'>;
    readonly startedAt: Prisma.FieldRef<"SplitExecution", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"SplitExecution", 'DateTime'>;
}
export type SplitExecutionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
    orderBy?: Prisma.SplitExecutionOrderByWithRelationInput | Prisma.SplitExecutionOrderByWithRelationInput[];
    cursor?: Prisma.SplitExecutionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitExecutionScalarFieldEnum | Prisma.SplitExecutionScalarFieldEnum[];
};
export type SplitExecutionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
    orderBy?: Prisma.SplitExecutionOrderByWithRelationInput | Prisma.SplitExecutionOrderByWithRelationInput[];
    cursor?: Prisma.SplitExecutionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitExecutionScalarFieldEnum | Prisma.SplitExecutionScalarFieldEnum[];
};
export type SplitExecutionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
    orderBy?: Prisma.SplitExecutionOrderByWithRelationInput | Prisma.SplitExecutionOrderByWithRelationInput[];
    cursor?: Prisma.SplitExecutionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitExecutionScalarFieldEnum | Prisma.SplitExecutionScalarFieldEnum[];
};
export type SplitExecutionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitExecutionCreateInput, Prisma.SplitExecutionUncheckedCreateInput>;
};
export type SplitExecutionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SplitExecutionCreateManyInput | Prisma.SplitExecutionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SplitExecutionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    data: Prisma.SplitExecutionCreateManyInput | Prisma.SplitExecutionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SplitExecutionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SplitExecutionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateInput, Prisma.SplitExecutionUncheckedUpdateInput>;
    where: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SplitExecutionUpdateManyMutationInput, Prisma.SplitExecutionUncheckedUpdateManyInput>;
    where?: Prisma.SplitExecutionWhereInput;
    limit?: number;
};
export type SplitExecutionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitExecutionUpdateManyMutationInput, Prisma.SplitExecutionUncheckedUpdateManyInput>;
    where?: Prisma.SplitExecutionWhereInput;
    limit?: number;
    include?: Prisma.SplitExecutionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SplitExecutionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where: Prisma.SplitExecutionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitExecutionCreateInput, Prisma.SplitExecutionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SplitExecutionUpdateInput, Prisma.SplitExecutionUncheckedUpdateInput>;
};
export type SplitExecutionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where: Prisma.SplitExecutionWhereUniqueInput;
};
export type SplitExecutionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitExecutionWhereInput;
    limit?: number;
};
export type SplitExecution$transfersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitExecution$ledgerTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitExecution$allocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where?: Prisma.SplitAllocationWhereInput;
    orderBy?: Prisma.SplitAllocationOrderByWithRelationInput | Prisma.SplitAllocationOrderByWithRelationInput[];
    cursor?: Prisma.SplitAllocationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitAllocationScalarFieldEnum | Prisma.SplitAllocationScalarFieldEnum[];
};
export type SplitExecutionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
};
