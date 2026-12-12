import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SplitAllocationModel = runtime.Types.Result.DefaultSelection<Prisma.$SplitAllocationPayload>;
export type AggregateSplitAllocation = {
    _count: SplitAllocationCountAggregateOutputType | null;
    _avg: SplitAllocationAvgAggregateOutputType | null;
    _sum: SplitAllocationSumAggregateOutputType | null;
    _min: SplitAllocationMinAggregateOutputType | null;
    _max: SplitAllocationMaxAggregateOutputType | null;
};
export type SplitAllocationAvgAggregateOutputType = {
    requestedMinor: number | null;
    allocatedMinor: number | null;
};
export type SplitAllocationSumAggregateOutputType = {
    requestedMinor: bigint | null;
    allocatedMinor: bigint | null;
};
export type SplitAllocationMinAggregateOutputType = {
    id: string | null;
    splitExecutionId: string | null;
    ruleId: string | null;
    destinationType: $Enums.SplitDestinationType | null;
    destinationId: string | null;
    destinationName: string | null;
    method: $Enums.SplitMethod | null;
    requestedMinor: bigint | null;
    allocatedMinor: bigint | null;
    status: $Enums.SplitAllocationStatus | null;
    reason: string | null;
    ledgerTransactionId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SplitAllocationMaxAggregateOutputType = {
    id: string | null;
    splitExecutionId: string | null;
    ruleId: string | null;
    destinationType: $Enums.SplitDestinationType | null;
    destinationId: string | null;
    destinationName: string | null;
    method: $Enums.SplitMethod | null;
    requestedMinor: bigint | null;
    allocatedMinor: bigint | null;
    status: $Enums.SplitAllocationStatus | null;
    reason: string | null;
    ledgerTransactionId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SplitAllocationCountAggregateOutputType = {
    id: number;
    splitExecutionId: number;
    ruleId: number;
    destinationType: number;
    destinationId: number;
    destinationName: number;
    method: number;
    requestedMinor: number;
    allocatedMinor: number;
    status: number;
    reason: number;
    ledgerTransactionId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SplitAllocationAvgAggregateInputType = {
    requestedMinor?: true;
    allocatedMinor?: true;
};
export type SplitAllocationSumAggregateInputType = {
    requestedMinor?: true;
    allocatedMinor?: true;
};
export type SplitAllocationMinAggregateInputType = {
    id?: true;
    splitExecutionId?: true;
    ruleId?: true;
    destinationType?: true;
    destinationId?: true;
    destinationName?: true;
    method?: true;
    requestedMinor?: true;
    allocatedMinor?: true;
    status?: true;
    reason?: true;
    ledgerTransactionId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SplitAllocationMaxAggregateInputType = {
    id?: true;
    splitExecutionId?: true;
    ruleId?: true;
    destinationType?: true;
    destinationId?: true;
    destinationName?: true;
    method?: true;
    requestedMinor?: true;
    allocatedMinor?: true;
    status?: true;
    reason?: true;
    ledgerTransactionId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SplitAllocationCountAggregateInputType = {
    id?: true;
    splitExecutionId?: true;
    ruleId?: true;
    destinationType?: true;
    destinationId?: true;
    destinationName?: true;
    method?: true;
    requestedMinor?: true;
    allocatedMinor?: true;
    status?: true;
    reason?: true;
    ledgerTransactionId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SplitAllocationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitAllocationWhereInput;
    orderBy?: Prisma.SplitAllocationOrderByWithRelationInput | Prisma.SplitAllocationOrderByWithRelationInput[];
    cursor?: Prisma.SplitAllocationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SplitAllocationCountAggregateInputType;
    _avg?: SplitAllocationAvgAggregateInputType;
    _sum?: SplitAllocationSumAggregateInputType;
    _min?: SplitAllocationMinAggregateInputType;
    _max?: SplitAllocationMaxAggregateInputType;
};
export type GetSplitAllocationAggregateType<T extends SplitAllocationAggregateArgs> = {
    [P in keyof T & keyof AggregateSplitAllocation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSplitAllocation[P]> : Prisma.GetScalarType<T[P], AggregateSplitAllocation[P]>;
};
export type SplitAllocationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitAllocationWhereInput;
    orderBy?: Prisma.SplitAllocationOrderByWithAggregationInput | Prisma.SplitAllocationOrderByWithAggregationInput[];
    by: Prisma.SplitAllocationScalarFieldEnum[] | Prisma.SplitAllocationScalarFieldEnum;
    having?: Prisma.SplitAllocationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SplitAllocationCountAggregateInputType | true;
    _avg?: SplitAllocationAvgAggregateInputType;
    _sum?: SplitAllocationSumAggregateInputType;
    _min?: SplitAllocationMinAggregateInputType;
    _max?: SplitAllocationMaxAggregateInputType;
};
export type SplitAllocationGroupByOutputType = {
    id: string;
    splitExecutionId: string;
    ruleId: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint;
    allocatedMinor: bigint;
    status: $Enums.SplitAllocationStatus;
    reason: string | null;
    ledgerTransactionId: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SplitAllocationCountAggregateOutputType | null;
    _avg: SplitAllocationAvgAggregateOutputType | null;
    _sum: SplitAllocationSumAggregateOutputType | null;
    _min: SplitAllocationMinAggregateOutputType | null;
    _max: SplitAllocationMaxAggregateOutputType | null;
};
export type GetSplitAllocationGroupByPayload<T extends SplitAllocationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SplitAllocationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SplitAllocationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SplitAllocationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SplitAllocationGroupByOutputType[P]>;
}>>;
export type SplitAllocationWhereInput = {
    AND?: Prisma.SplitAllocationWhereInput | Prisma.SplitAllocationWhereInput[];
    OR?: Prisma.SplitAllocationWhereInput[];
    NOT?: Prisma.SplitAllocationWhereInput | Prisma.SplitAllocationWhereInput[];
    id?: Prisma.StringFilter<"SplitAllocation"> | string;
    splitExecutionId?: Prisma.StringFilter<"SplitAllocation"> | string;
    ruleId?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFilter<"SplitAllocation"> | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFilter<"SplitAllocation"> | string;
    destinationName?: Prisma.StringFilter<"SplitAllocation"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitAllocation"> | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFilter<"SplitAllocation"> | $Enums.SplitAllocationStatus;
    reason?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    ledgerTransactionId?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
    execution?: Prisma.XOR<Prisma.SplitExecutionScalarRelationFilter, Prisma.SplitExecutionWhereInput>;
    rule?: Prisma.XOR<Prisma.SplitRuleNullableScalarRelationFilter, Prisma.SplitRuleWhereInput> | null;
    ledgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    transfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
};
export type SplitAllocationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    ruleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    destinationType?: Prisma.SortOrder;
    destinationId?: Prisma.SortOrder;
    destinationName?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    execution?: Prisma.SplitExecutionOrderByWithRelationInput;
    rule?: Prisma.SplitRuleOrderByWithRelationInput;
    ledgerTransaction?: Prisma.LedgerTransactionOrderByWithRelationInput;
    transfer?: Prisma.TransferOrderByWithRelationInput;
};
export type SplitAllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    ledgerTransactionId?: string;
    splitExecutionId_ruleId?: Prisma.SplitAllocationSplitExecutionIdRuleIdCompoundUniqueInput;
    AND?: Prisma.SplitAllocationWhereInput | Prisma.SplitAllocationWhereInput[];
    OR?: Prisma.SplitAllocationWhereInput[];
    NOT?: Prisma.SplitAllocationWhereInput | Prisma.SplitAllocationWhereInput[];
    splitExecutionId?: Prisma.StringFilter<"SplitAllocation"> | string;
    ruleId?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFilter<"SplitAllocation"> | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFilter<"SplitAllocation"> | string;
    destinationName?: Prisma.StringFilter<"SplitAllocation"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitAllocation"> | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFilter<"SplitAllocation"> | $Enums.SplitAllocationStatus;
    reason?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
    execution?: Prisma.XOR<Prisma.SplitExecutionScalarRelationFilter, Prisma.SplitExecutionWhereInput>;
    rule?: Prisma.XOR<Prisma.SplitRuleNullableScalarRelationFilter, Prisma.SplitRuleWhereInput> | null;
    ledgerTransaction?: Prisma.XOR<Prisma.LedgerTransactionNullableScalarRelationFilter, Prisma.LedgerTransactionWhereInput> | null;
    transfer?: Prisma.XOR<Prisma.TransferNullableScalarRelationFilter, Prisma.TransferWhereInput> | null;
}, "id" | "ledgerTransactionId" | "splitExecutionId_ruleId">;
export type SplitAllocationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    ruleId?: Prisma.SortOrderInput | Prisma.SortOrder;
    destinationType?: Prisma.SortOrder;
    destinationId?: Prisma.SortOrder;
    destinationName?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SplitAllocationCountOrderByAggregateInput;
    _avg?: Prisma.SplitAllocationAvgOrderByAggregateInput;
    _max?: Prisma.SplitAllocationMaxOrderByAggregateInput;
    _min?: Prisma.SplitAllocationMinOrderByAggregateInput;
    _sum?: Prisma.SplitAllocationSumOrderByAggregateInput;
};
export type SplitAllocationScalarWhereWithAggregatesInput = {
    AND?: Prisma.SplitAllocationScalarWhereWithAggregatesInput | Prisma.SplitAllocationScalarWhereWithAggregatesInput[];
    OR?: Prisma.SplitAllocationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SplitAllocationScalarWhereWithAggregatesInput | Prisma.SplitAllocationScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SplitAllocation"> | string;
    splitExecutionId?: Prisma.StringWithAggregatesFilter<"SplitAllocation"> | string;
    ruleId?: Prisma.StringNullableWithAggregatesFilter<"SplitAllocation"> | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeWithAggregatesFilter<"SplitAllocation"> | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringWithAggregatesFilter<"SplitAllocation"> | string;
    destinationName?: Prisma.StringWithAggregatesFilter<"SplitAllocation"> | string;
    method?: Prisma.EnumSplitMethodWithAggregatesFilter<"SplitAllocation"> | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntWithAggregatesFilter<"SplitAllocation"> | bigint | number;
    allocatedMinor?: Prisma.BigIntWithAggregatesFilter<"SplitAllocation"> | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusWithAggregatesFilter<"SplitAllocation"> | $Enums.SplitAllocationStatus;
    reason?: Prisma.StringNullableWithAggregatesFilter<"SplitAllocation"> | string | null;
    ledgerTransactionId?: Prisma.StringNullableWithAggregatesFilter<"SplitAllocation"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SplitAllocation"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SplitAllocation"> | Date | string;
};
export type SplitAllocationCreateInput = {
    id?: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    execution: Prisma.SplitExecutionCreateNestedOneWithoutAllocationsInput;
    rule?: Prisma.SplitRuleCreateNestedOneWithoutAllocationsInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutAllocationInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationUncheckedCreateInput = {
    id?: string;
    splitExecutionId: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    execution?: Prisma.SplitExecutionUpdateOneRequiredWithoutAllocationsNestedInput;
    rule?: Prisma.SplitRuleUpdateOneWithoutAllocationsNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutAllocationNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationCreateManyInput = {
    id?: string;
    splitExecutionId: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitAllocationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitAllocationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitAllocationListRelationFilter = {
    every?: Prisma.SplitAllocationWhereInput;
    some?: Prisma.SplitAllocationWhereInput;
    none?: Prisma.SplitAllocationWhereInput;
};
export type SplitAllocationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SplitAllocationNullableScalarRelationFilter = {
    is?: Prisma.SplitAllocationWhereInput | null;
    isNot?: Prisma.SplitAllocationWhereInput | null;
};
export type SplitAllocationSplitExecutionIdRuleIdCompoundUniqueInput = {
    splitExecutionId: string;
    ruleId: string;
};
export type SplitAllocationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    ruleId?: Prisma.SortOrder;
    destinationType?: Prisma.SortOrder;
    destinationId?: Prisma.SortOrder;
    destinationName?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitAllocationAvgOrderByAggregateInput = {
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
};
export type SplitAllocationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    ruleId?: Prisma.SortOrder;
    destinationType?: Prisma.SortOrder;
    destinationId?: Prisma.SortOrder;
    destinationName?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitAllocationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    splitExecutionId?: Prisma.SortOrder;
    ruleId?: Prisma.SortOrder;
    destinationType?: Prisma.SortOrder;
    destinationId?: Prisma.SortOrder;
    destinationName?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    ledgerTransactionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitAllocationSumOrderByAggregateInput = {
    requestedMinor?: Prisma.SortOrder;
    allocatedMinor?: Prisma.SortOrder;
};
export type SplitAllocationCreateNestedManyWithoutRuleInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput> | Prisma.SplitAllocationCreateWithoutRuleInput[] | Prisma.SplitAllocationUncheckedCreateWithoutRuleInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutRuleInput | Prisma.SplitAllocationCreateOrConnectWithoutRuleInput[];
    createMany?: Prisma.SplitAllocationCreateManyRuleInputEnvelope;
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
};
export type SplitAllocationUncheckedCreateNestedManyWithoutRuleInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput> | Prisma.SplitAllocationCreateWithoutRuleInput[] | Prisma.SplitAllocationUncheckedCreateWithoutRuleInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutRuleInput | Prisma.SplitAllocationCreateOrConnectWithoutRuleInput[];
    createMany?: Prisma.SplitAllocationCreateManyRuleInputEnvelope;
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
};
export type SplitAllocationUpdateManyWithoutRuleNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput> | Prisma.SplitAllocationCreateWithoutRuleInput[] | Prisma.SplitAllocationUncheckedCreateWithoutRuleInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutRuleInput | Prisma.SplitAllocationCreateOrConnectWithoutRuleInput[];
    upsert?: Prisma.SplitAllocationUpsertWithWhereUniqueWithoutRuleInput | Prisma.SplitAllocationUpsertWithWhereUniqueWithoutRuleInput[];
    createMany?: Prisma.SplitAllocationCreateManyRuleInputEnvelope;
    set?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    disconnect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    delete?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    update?: Prisma.SplitAllocationUpdateWithWhereUniqueWithoutRuleInput | Prisma.SplitAllocationUpdateWithWhereUniqueWithoutRuleInput[];
    updateMany?: Prisma.SplitAllocationUpdateManyWithWhereWithoutRuleInput | Prisma.SplitAllocationUpdateManyWithWhereWithoutRuleInput[];
    deleteMany?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
};
export type SplitAllocationUncheckedUpdateManyWithoutRuleNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput> | Prisma.SplitAllocationCreateWithoutRuleInput[] | Prisma.SplitAllocationUncheckedCreateWithoutRuleInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutRuleInput | Prisma.SplitAllocationCreateOrConnectWithoutRuleInput[];
    upsert?: Prisma.SplitAllocationUpsertWithWhereUniqueWithoutRuleInput | Prisma.SplitAllocationUpsertWithWhereUniqueWithoutRuleInput[];
    createMany?: Prisma.SplitAllocationCreateManyRuleInputEnvelope;
    set?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    disconnect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    delete?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    update?: Prisma.SplitAllocationUpdateWithWhereUniqueWithoutRuleInput | Prisma.SplitAllocationUpdateWithWhereUniqueWithoutRuleInput[];
    updateMany?: Prisma.SplitAllocationUpdateManyWithWhereWithoutRuleInput | Prisma.SplitAllocationUpdateManyWithWhereWithoutRuleInput[];
    deleteMany?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
};
export type SplitAllocationCreateNestedManyWithoutExecutionInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput> | Prisma.SplitAllocationCreateWithoutExecutionInput[] | Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput | Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput[];
    createMany?: Prisma.SplitAllocationCreateManyExecutionInputEnvelope;
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
};
export type SplitAllocationUncheckedCreateNestedManyWithoutExecutionInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput> | Prisma.SplitAllocationCreateWithoutExecutionInput[] | Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput | Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput[];
    createMany?: Prisma.SplitAllocationCreateManyExecutionInputEnvelope;
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
};
export type SplitAllocationUpdateManyWithoutExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput> | Prisma.SplitAllocationCreateWithoutExecutionInput[] | Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput | Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput[];
    upsert?: Prisma.SplitAllocationUpsertWithWhereUniqueWithoutExecutionInput | Prisma.SplitAllocationUpsertWithWhereUniqueWithoutExecutionInput[];
    createMany?: Prisma.SplitAllocationCreateManyExecutionInputEnvelope;
    set?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    disconnect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    delete?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    update?: Prisma.SplitAllocationUpdateWithWhereUniqueWithoutExecutionInput | Prisma.SplitAllocationUpdateWithWhereUniqueWithoutExecutionInput[];
    updateMany?: Prisma.SplitAllocationUpdateManyWithWhereWithoutExecutionInput | Prisma.SplitAllocationUpdateManyWithWhereWithoutExecutionInput[];
    deleteMany?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
};
export type SplitAllocationUncheckedUpdateManyWithoutExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput> | Prisma.SplitAllocationCreateWithoutExecutionInput[] | Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput[];
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput | Prisma.SplitAllocationCreateOrConnectWithoutExecutionInput[];
    upsert?: Prisma.SplitAllocationUpsertWithWhereUniqueWithoutExecutionInput | Prisma.SplitAllocationUpsertWithWhereUniqueWithoutExecutionInput[];
    createMany?: Prisma.SplitAllocationCreateManyExecutionInputEnvelope;
    set?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    disconnect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    delete?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    connect?: Prisma.SplitAllocationWhereUniqueInput | Prisma.SplitAllocationWhereUniqueInput[];
    update?: Prisma.SplitAllocationUpdateWithWhereUniqueWithoutExecutionInput | Prisma.SplitAllocationUpdateWithWhereUniqueWithoutExecutionInput[];
    updateMany?: Prisma.SplitAllocationUpdateManyWithWhereWithoutExecutionInput | Prisma.SplitAllocationUpdateManyWithWhereWithoutExecutionInput[];
    deleteMany?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
};
export type SplitAllocationCreateNestedOneWithoutTransferInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutTransferInput, Prisma.SplitAllocationUncheckedCreateWithoutTransferInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutTransferInput;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationUpdateOneWithoutTransferNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutTransferInput, Prisma.SplitAllocationUncheckedCreateWithoutTransferInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutTransferInput;
    upsert?: Prisma.SplitAllocationUpsertWithoutTransferInput;
    disconnect?: Prisma.SplitAllocationWhereInput | boolean;
    delete?: Prisma.SplitAllocationWhereInput | boolean;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitAllocationUpdateToOneWithWhereWithoutTransferInput, Prisma.SplitAllocationUpdateWithoutTransferInput>, Prisma.SplitAllocationUncheckedUpdateWithoutTransferInput>;
};
export type SplitAllocationCreateNestedOneWithoutLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutLedgerTransactionInput;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationUncheckedCreateNestedOneWithoutLedgerTransactionInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutLedgerTransactionInput;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationUpdateOneWithoutLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutLedgerTransactionInput;
    upsert?: Prisma.SplitAllocationUpsertWithoutLedgerTransactionInput;
    disconnect?: Prisma.SplitAllocationWhereInput | boolean;
    delete?: Prisma.SplitAllocationWhereInput | boolean;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitAllocationUpdateToOneWithWhereWithoutLedgerTransactionInput, Prisma.SplitAllocationUpdateWithoutLedgerTransactionInput>, Prisma.SplitAllocationUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type SplitAllocationUncheckedUpdateOneWithoutLedgerTransactionNestedInput = {
    create?: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
    connectOrCreate?: Prisma.SplitAllocationCreateOrConnectWithoutLedgerTransactionInput;
    upsert?: Prisma.SplitAllocationUpsertWithoutLedgerTransactionInput;
    disconnect?: Prisma.SplitAllocationWhereInput | boolean;
    delete?: Prisma.SplitAllocationWhereInput | boolean;
    connect?: Prisma.SplitAllocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitAllocationUpdateToOneWithWhereWithoutLedgerTransactionInput, Prisma.SplitAllocationUpdateWithoutLedgerTransactionInput>, Prisma.SplitAllocationUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type EnumSplitDestinationTypeFieldUpdateOperationsInput = {
    set?: $Enums.SplitDestinationType;
};
export type EnumSplitAllocationStatusFieldUpdateOperationsInput = {
    set?: $Enums.SplitAllocationStatus;
};
export type SplitAllocationCreateWithoutRuleInput = {
    id?: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    execution: Prisma.SplitExecutionCreateNestedOneWithoutAllocationsInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutAllocationInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationUncheckedCreateWithoutRuleInput = {
    id?: string;
    splitExecutionId: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationCreateOrConnectWithoutRuleInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput>;
};
export type SplitAllocationCreateManyRuleInputEnvelope = {
    data: Prisma.SplitAllocationCreateManyRuleInput | Prisma.SplitAllocationCreateManyRuleInput[];
    skipDuplicates?: boolean;
};
export type SplitAllocationUpsertWithWhereUniqueWithoutRuleInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    update: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutRuleInput, Prisma.SplitAllocationUncheckedUpdateWithoutRuleInput>;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutRuleInput, Prisma.SplitAllocationUncheckedCreateWithoutRuleInput>;
};
export type SplitAllocationUpdateWithWhereUniqueWithoutRuleInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutRuleInput, Prisma.SplitAllocationUncheckedUpdateWithoutRuleInput>;
};
export type SplitAllocationUpdateManyWithWhereWithoutRuleInput = {
    where: Prisma.SplitAllocationScalarWhereInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateManyMutationInput, Prisma.SplitAllocationUncheckedUpdateManyWithoutRuleInput>;
};
export type SplitAllocationScalarWhereInput = {
    AND?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
    OR?: Prisma.SplitAllocationScalarWhereInput[];
    NOT?: Prisma.SplitAllocationScalarWhereInput | Prisma.SplitAllocationScalarWhereInput[];
    id?: Prisma.StringFilter<"SplitAllocation"> | string;
    splitExecutionId?: Prisma.StringFilter<"SplitAllocation"> | string;
    ruleId?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFilter<"SplitAllocation"> | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFilter<"SplitAllocation"> | string;
    destinationName?: Prisma.StringFilter<"SplitAllocation"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitAllocation"> | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    allocatedMinor?: Prisma.BigIntFilter<"SplitAllocation"> | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFilter<"SplitAllocation"> | $Enums.SplitAllocationStatus;
    reason?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    ledgerTransactionId?: Prisma.StringNullableFilter<"SplitAllocation"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitAllocation"> | Date | string;
};
export type SplitAllocationCreateWithoutExecutionInput = {
    id?: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rule?: Prisma.SplitRuleCreateNestedOneWithoutAllocationsInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutAllocationInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationUncheckedCreateWithoutExecutionInput = {
    id?: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationCreateOrConnectWithoutExecutionInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput>;
};
export type SplitAllocationCreateManyExecutionInputEnvelope = {
    data: Prisma.SplitAllocationCreateManyExecutionInput | Prisma.SplitAllocationCreateManyExecutionInput[];
    skipDuplicates?: boolean;
};
export type SplitAllocationUpsertWithWhereUniqueWithoutExecutionInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    update: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutExecutionInput, Prisma.SplitAllocationUncheckedUpdateWithoutExecutionInput>;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutExecutionInput, Prisma.SplitAllocationUncheckedCreateWithoutExecutionInput>;
};
export type SplitAllocationUpdateWithWhereUniqueWithoutExecutionInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutExecutionInput, Prisma.SplitAllocationUncheckedUpdateWithoutExecutionInput>;
};
export type SplitAllocationUpdateManyWithWhereWithoutExecutionInput = {
    where: Prisma.SplitAllocationScalarWhereInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateManyMutationInput, Prisma.SplitAllocationUncheckedUpdateManyWithoutExecutionInput>;
};
export type SplitAllocationCreateWithoutTransferInput = {
    id?: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    execution: Prisma.SplitExecutionCreateNestedOneWithoutAllocationsInput;
    rule?: Prisma.SplitRuleCreateNestedOneWithoutAllocationsInput;
    ledgerTransaction?: Prisma.LedgerTransactionCreateNestedOneWithoutAllocationInput;
};
export type SplitAllocationUncheckedCreateWithoutTransferInput = {
    id?: string;
    splitExecutionId: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitAllocationCreateOrConnectWithoutTransferInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutTransferInput, Prisma.SplitAllocationUncheckedCreateWithoutTransferInput>;
};
export type SplitAllocationUpsertWithoutTransferInput = {
    update: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutTransferInput, Prisma.SplitAllocationUncheckedUpdateWithoutTransferInput>;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutTransferInput, Prisma.SplitAllocationUncheckedCreateWithoutTransferInput>;
    where?: Prisma.SplitAllocationWhereInput;
};
export type SplitAllocationUpdateToOneWithWhereWithoutTransferInput = {
    where?: Prisma.SplitAllocationWhereInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutTransferInput, Prisma.SplitAllocationUncheckedUpdateWithoutTransferInput>;
};
export type SplitAllocationUpdateWithoutTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    execution?: Prisma.SplitExecutionUpdateOneRequiredWithoutAllocationsNestedInput;
    rule?: Prisma.SplitRuleUpdateOneWithoutAllocationsNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateWithoutTransferInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitAllocationCreateWithoutLedgerTransactionInput = {
    id?: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    execution: Prisma.SplitExecutionCreateNestedOneWithoutAllocationsInput;
    rule?: Prisma.SplitRuleCreateNestedOneWithoutAllocationsInput;
    transfer?: Prisma.TransferCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationUncheckedCreateWithoutLedgerTransactionInput = {
    id?: string;
    splitExecutionId: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    transfer?: Prisma.TransferUncheckedCreateNestedOneWithoutSplitAllocationInput;
};
export type SplitAllocationCreateOrConnectWithoutLedgerTransactionInput = {
    where: Prisma.SplitAllocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
};
export type SplitAllocationUpsertWithoutLedgerTransactionInput = {
    update: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedUpdateWithoutLedgerTransactionInput>;
    create: Prisma.XOR<Prisma.SplitAllocationCreateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedCreateWithoutLedgerTransactionInput>;
    where?: Prisma.SplitAllocationWhereInput;
};
export type SplitAllocationUpdateToOneWithWhereWithoutLedgerTransactionInput = {
    where?: Prisma.SplitAllocationWhereInput;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateWithoutLedgerTransactionInput, Prisma.SplitAllocationUncheckedUpdateWithoutLedgerTransactionInput>;
};
export type SplitAllocationUpdateWithoutLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    execution?: Prisma.SplitExecutionUpdateOneRequiredWithoutAllocationsNestedInput;
    rule?: Prisma.SplitRuleUpdateOneWithoutAllocationsNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateWithoutLedgerTransactionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationCreateManyRuleInput = {
    id?: string;
    splitExecutionId: string;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitAllocationUpdateWithoutRuleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    execution?: Prisma.SplitExecutionUpdateOneRequiredWithoutAllocationsNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutAllocationNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateWithoutRuleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateManyWithoutRuleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    splitExecutionId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitAllocationCreateManyExecutionInput = {
    id?: string;
    ruleId?: string | null;
    destinationType: $Enums.SplitDestinationType;
    destinationId: string;
    destinationName: string;
    method: $Enums.SplitMethod;
    requestedMinor: bigint | number;
    allocatedMinor?: bigint | number;
    status: $Enums.SplitAllocationStatus;
    reason?: string | null;
    ledgerTransactionId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitAllocationUpdateWithoutExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rule?: Prisma.SplitRuleUpdateOneWithoutAllocationsNestedInput;
    ledgerTransaction?: Prisma.LedgerTransactionUpdateOneWithoutAllocationNestedInput;
    transfer?: Prisma.TransferUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateWithoutExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    transfer?: Prisma.TransferUncheckedUpdateOneWithoutSplitAllocationNestedInput;
};
export type SplitAllocationUncheckedUpdateManyWithoutExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    destinationType?: Prisma.EnumSplitDestinationTypeFieldUpdateOperationsInput | $Enums.SplitDestinationType;
    destinationId?: Prisma.StringFieldUpdateOperationsInput | string;
    destinationName?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    requestedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    allocatedMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    status?: Prisma.EnumSplitAllocationStatusFieldUpdateOperationsInput | $Enums.SplitAllocationStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ledgerTransactionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitAllocationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    splitExecutionId?: boolean;
    ruleId?: boolean;
    destinationType?: boolean;
    destinationId?: boolean;
    destinationName?: boolean;
    method?: boolean;
    requestedMinor?: boolean;
    allocatedMinor?: boolean;
    status?: boolean;
    reason?: boolean;
    ledgerTransactionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
    transfer?: boolean | Prisma.SplitAllocation$transferArgs<ExtArgs>;
}, ExtArgs["result"]["splitAllocation"]>;
export type SplitAllocationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    splitExecutionId?: boolean;
    ruleId?: boolean;
    destinationType?: boolean;
    destinationId?: boolean;
    destinationName?: boolean;
    method?: boolean;
    requestedMinor?: boolean;
    allocatedMinor?: boolean;
    status?: boolean;
    reason?: boolean;
    ledgerTransactionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
}, ExtArgs["result"]["splitAllocation"]>;
export type SplitAllocationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    splitExecutionId?: boolean;
    ruleId?: boolean;
    destinationType?: boolean;
    destinationId?: boolean;
    destinationName?: boolean;
    method?: boolean;
    requestedMinor?: boolean;
    allocatedMinor?: boolean;
    status?: boolean;
    reason?: boolean;
    ledgerTransactionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
}, ExtArgs["result"]["splitAllocation"]>;
export type SplitAllocationSelectScalar = {
    id?: boolean;
    splitExecutionId?: boolean;
    ruleId?: boolean;
    destinationType?: boolean;
    destinationId?: boolean;
    destinationName?: boolean;
    method?: boolean;
    requestedMinor?: boolean;
    allocatedMinor?: boolean;
    status?: boolean;
    reason?: boolean;
    ledgerTransactionId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SplitAllocationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "splitExecutionId" | "ruleId" | "destinationType" | "destinationId" | "destinationName" | "method" | "requestedMinor" | "allocatedMinor" | "status" | "reason" | "ledgerTransactionId" | "createdAt" | "updatedAt", ExtArgs["result"]["splitAllocation"]>;
export type SplitAllocationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
    transfer?: boolean | Prisma.SplitAllocation$transferArgs<ExtArgs>;
};
export type SplitAllocationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
};
export type SplitAllocationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    execution?: boolean | Prisma.SplitExecutionDefaultArgs<ExtArgs>;
    rule?: boolean | Prisma.SplitAllocation$ruleArgs<ExtArgs>;
    ledgerTransaction?: boolean | Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>;
};
export type $SplitAllocationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SplitAllocation";
    objects: {
        execution: Prisma.$SplitExecutionPayload<ExtArgs>;
        rule: Prisma.$SplitRulePayload<ExtArgs> | null;
        ledgerTransaction: Prisma.$LedgerTransactionPayload<ExtArgs> | null;
        transfer: Prisma.$TransferPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        splitExecutionId: string;
        ruleId: string | null;
        destinationType: $Enums.SplitDestinationType;
        destinationId: string;
        destinationName: string;
        method: $Enums.SplitMethod;
        requestedMinor: bigint;
        allocatedMinor: bigint;
        status: $Enums.SplitAllocationStatus;
        reason: string | null;
        ledgerTransactionId: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["splitAllocation"]>;
    composites: {};
};
export type SplitAllocationGetPayload<S extends boolean | null | undefined | SplitAllocationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload, S>;
export type SplitAllocationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SplitAllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SplitAllocationCountAggregateInputType | true;
};
export interface SplitAllocationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SplitAllocation'];
        meta: {
            name: 'SplitAllocation';
        };
    };
    findUnique<T extends SplitAllocationFindUniqueArgs>(args: Prisma.SelectSubset<T, SplitAllocationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SplitAllocationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SplitAllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SplitAllocationFindFirstArgs>(args?: Prisma.SelectSubset<T, SplitAllocationFindFirstArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SplitAllocationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SplitAllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SplitAllocationFindManyArgs>(args?: Prisma.SelectSubset<T, SplitAllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SplitAllocationCreateArgs>(args: Prisma.SelectSubset<T, SplitAllocationCreateArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SplitAllocationCreateManyArgs>(args?: Prisma.SelectSubset<T, SplitAllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SplitAllocationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SplitAllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SplitAllocationDeleteArgs>(args: Prisma.SelectSubset<T, SplitAllocationDeleteArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SplitAllocationUpdateArgs>(args: Prisma.SelectSubset<T, SplitAllocationUpdateArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SplitAllocationDeleteManyArgs>(args?: Prisma.SelectSubset<T, SplitAllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SplitAllocationUpdateManyArgs>(args: Prisma.SelectSubset<T, SplitAllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SplitAllocationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SplitAllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SplitAllocationUpsertArgs>(args: Prisma.SelectSubset<T, SplitAllocationUpsertArgs<ExtArgs>>): Prisma.Prisma__SplitAllocationClient<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SplitAllocationCountArgs>(args?: Prisma.Subset<T, SplitAllocationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SplitAllocationCountAggregateOutputType> : number>;
    aggregate<T extends SplitAllocationAggregateArgs>(args: Prisma.Subset<T, SplitAllocationAggregateArgs>): Prisma.PrismaPromise<GetSplitAllocationAggregateType<T>>;
    groupBy<T extends SplitAllocationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SplitAllocationGroupByArgs['orderBy'];
    } : {
        orderBy?: SplitAllocationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SplitAllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSplitAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SplitAllocationFieldRefs;
}
export interface Prisma__SplitAllocationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    execution<T extends Prisma.SplitExecutionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitExecutionDefaultArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    rule<T extends Prisma.SplitAllocation$ruleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitAllocation$ruleArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ledgerTransaction<T extends Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitAllocation$ledgerTransactionArgs<ExtArgs>>): Prisma.Prisma__LedgerTransactionClient<runtime.Types.Result.GetResult<Prisma.$LedgerTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    transfer<T extends Prisma.SplitAllocation$transferArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitAllocation$transferArgs<ExtArgs>>): Prisma.Prisma__TransferClient<runtime.Types.Result.GetResult<Prisma.$TransferPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SplitAllocationFieldRefs {
    readonly id: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly splitExecutionId: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly ruleId: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly destinationType: Prisma.FieldRef<"SplitAllocation", 'SplitDestinationType'>;
    readonly destinationId: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly destinationName: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly method: Prisma.FieldRef<"SplitAllocation", 'SplitMethod'>;
    readonly requestedMinor: Prisma.FieldRef<"SplitAllocation", 'BigInt'>;
    readonly allocatedMinor: Prisma.FieldRef<"SplitAllocation", 'BigInt'>;
    readonly status: Prisma.FieldRef<"SplitAllocation", 'SplitAllocationStatus'>;
    readonly reason: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly ledgerTransactionId: Prisma.FieldRef<"SplitAllocation", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SplitAllocation", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SplitAllocation", 'DateTime'>;
}
export type SplitAllocationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitAllocationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitAllocationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitAllocationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitAllocationCreateInput, Prisma.SplitAllocationUncheckedCreateInput>;
};
export type SplitAllocationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SplitAllocationCreateManyInput | Prisma.SplitAllocationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SplitAllocationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    data: Prisma.SplitAllocationCreateManyInput | Prisma.SplitAllocationCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SplitAllocationIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SplitAllocationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateInput, Prisma.SplitAllocationUncheckedUpdateInput>;
    where: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SplitAllocationUpdateManyMutationInput, Prisma.SplitAllocationUncheckedUpdateManyInput>;
    where?: Prisma.SplitAllocationWhereInput;
    limit?: number;
};
export type SplitAllocationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitAllocationUpdateManyMutationInput, Prisma.SplitAllocationUncheckedUpdateManyInput>;
    where?: Prisma.SplitAllocationWhereInput;
    limit?: number;
    include?: Prisma.SplitAllocationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SplitAllocationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where: Prisma.SplitAllocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitAllocationCreateInput, Prisma.SplitAllocationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SplitAllocationUpdateInput, Prisma.SplitAllocationUncheckedUpdateInput>;
};
export type SplitAllocationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
    where: Prisma.SplitAllocationWhereUniqueInput;
};
export type SplitAllocationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitAllocationWhereInput;
    limit?: number;
};
export type SplitAllocation$ruleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where?: Prisma.SplitRuleWhereInput;
};
export type SplitAllocation$ledgerTransactionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerTransactionSelect<ExtArgs> | null;
    omit?: Prisma.LedgerTransactionOmit<ExtArgs> | null;
    include?: Prisma.LedgerTransactionInclude<ExtArgs> | null;
    where?: Prisma.LedgerTransactionWhereInput;
};
export type SplitAllocation$transferArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransferSelect<ExtArgs> | null;
    omit?: Prisma.TransferOmit<ExtArgs> | null;
    include?: Prisma.TransferInclude<ExtArgs> | null;
    where?: Prisma.TransferWhereInput;
};
export type SplitAllocationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitAllocationSelect<ExtArgs> | null;
    omit?: Prisma.SplitAllocationOmit<ExtArgs> | null;
    include?: Prisma.SplitAllocationInclude<ExtArgs> | null;
};
