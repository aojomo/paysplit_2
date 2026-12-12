import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SplitRuleModel = runtime.Types.Result.DefaultSelection<Prisma.$SplitRulePayload>;
export type AggregateSplitRule = {
    _count: SplitRuleCountAggregateOutputType | null;
    _avg: SplitRuleAvgAggregateOutputType | null;
    _sum: SplitRuleSumAggregateOutputType | null;
    _min: SplitRuleMinAggregateOutputType | null;
    _max: SplitRuleMaxAggregateOutputType | null;
};
export type SplitRuleAvgAggregateOutputType = {
    fixedMinor: number | null;
    percentageBps: number | null;
    priority: number | null;
};
export type SplitRuleSumAggregateOutputType = {
    fixedMinor: bigint | null;
    percentageBps: number | null;
    priority: number | null;
};
export type SplitRuleMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    method: $Enums.SplitMethod | null;
    fixedMinor: bigint | null;
    percentageBps: number | null;
    priority: number | null;
    isActive: boolean | null;
    walletId: string | null;
    beneficiaryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SplitRuleMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    method: $Enums.SplitMethod | null;
    fixedMinor: bigint | null;
    percentageBps: number | null;
    priority: number | null;
    isActive: boolean | null;
    walletId: string | null;
    beneficiaryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SplitRuleCountAggregateOutputType = {
    id: number;
    userId: number;
    name: number;
    method: number;
    fixedMinor: number;
    percentageBps: number;
    priority: number;
    isActive: number;
    walletId: number;
    beneficiaryId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SplitRuleAvgAggregateInputType = {
    fixedMinor?: true;
    percentageBps?: true;
    priority?: true;
};
export type SplitRuleSumAggregateInputType = {
    fixedMinor?: true;
    percentageBps?: true;
    priority?: true;
};
export type SplitRuleMinAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    method?: true;
    fixedMinor?: true;
    percentageBps?: true;
    priority?: true;
    isActive?: true;
    walletId?: true;
    beneficiaryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SplitRuleMaxAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    method?: true;
    fixedMinor?: true;
    percentageBps?: true;
    priority?: true;
    isActive?: true;
    walletId?: true;
    beneficiaryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SplitRuleCountAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    method?: true;
    fixedMinor?: true;
    percentageBps?: true;
    priority?: true;
    isActive?: true;
    walletId?: true;
    beneficiaryId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SplitRuleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitRuleWhereInput;
    orderBy?: Prisma.SplitRuleOrderByWithRelationInput | Prisma.SplitRuleOrderByWithRelationInput[];
    cursor?: Prisma.SplitRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SplitRuleCountAggregateInputType;
    _avg?: SplitRuleAvgAggregateInputType;
    _sum?: SplitRuleSumAggregateInputType;
    _min?: SplitRuleMinAggregateInputType;
    _max?: SplitRuleMaxAggregateInputType;
};
export type GetSplitRuleAggregateType<T extends SplitRuleAggregateArgs> = {
    [P in keyof T & keyof AggregateSplitRule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSplitRule[P]> : Prisma.GetScalarType<T[P], AggregateSplitRule[P]>;
};
export type SplitRuleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitRuleWhereInput;
    orderBy?: Prisma.SplitRuleOrderByWithAggregationInput | Prisma.SplitRuleOrderByWithAggregationInput[];
    by: Prisma.SplitRuleScalarFieldEnum[] | Prisma.SplitRuleScalarFieldEnum;
    having?: Prisma.SplitRuleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SplitRuleCountAggregateInputType | true;
    _avg?: SplitRuleAvgAggregateInputType;
    _sum?: SplitRuleSumAggregateInputType;
    _min?: SplitRuleMinAggregateInputType;
    _max?: SplitRuleMaxAggregateInputType;
};
export type SplitRuleGroupByOutputType = {
    id: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor: bigint | null;
    percentageBps: number | null;
    priority: number;
    isActive: boolean;
    walletId: string | null;
    beneficiaryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SplitRuleCountAggregateOutputType | null;
    _avg: SplitRuleAvgAggregateOutputType | null;
    _sum: SplitRuleSumAggregateOutputType | null;
    _min: SplitRuleMinAggregateOutputType | null;
    _max: SplitRuleMaxAggregateOutputType | null;
};
export type GetSplitRuleGroupByPayload<T extends SplitRuleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SplitRuleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SplitRuleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SplitRuleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SplitRuleGroupByOutputType[P]>;
}>>;
export type SplitRuleWhereInput = {
    AND?: Prisma.SplitRuleWhereInput | Prisma.SplitRuleWhereInput[];
    OR?: Prisma.SplitRuleWhereInput[];
    NOT?: Prisma.SplitRuleWhereInput | Prisma.SplitRuleWhereInput[];
    id?: Prisma.StringFilter<"SplitRule"> | string;
    userId?: Prisma.StringFilter<"SplitRule"> | string;
    name?: Prisma.StringFilter<"SplitRule"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitRule"> | $Enums.SplitMethod;
    fixedMinor?: Prisma.BigIntNullableFilter<"SplitRule"> | bigint | number | null;
    percentageBps?: Prisma.IntNullableFilter<"SplitRule"> | number | null;
    priority?: Prisma.IntFilter<"SplitRule"> | number;
    isActive?: Prisma.BoolFilter<"SplitRule"> | boolean;
    walletId?: Prisma.StringNullableFilter<"SplitRule"> | string | null;
    beneficiaryId?: Prisma.StringNullableFilter<"SplitRule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    wallet?: Prisma.XOR<Prisma.WalletNullableScalarRelationFilter, Prisma.WalletWhereInput> | null;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryNullableScalarRelationFilter, Prisma.BeneficiaryWhereInput> | null;
    allocations?: Prisma.SplitAllocationListRelationFilter;
};
export type SplitRuleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    fixedMinor?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentageBps?: Prisma.SortOrderInput | Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    walletId?: Prisma.SortOrderInput | Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    wallet?: Prisma.WalletOrderByWithRelationInput;
    beneficiary?: Prisma.BeneficiaryOrderByWithRelationInput;
    allocations?: Prisma.SplitAllocationOrderByRelationAggregateInput;
};
export type SplitRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    walletId?: string;
    beneficiaryId?: string;
    AND?: Prisma.SplitRuleWhereInput | Prisma.SplitRuleWhereInput[];
    OR?: Prisma.SplitRuleWhereInput[];
    NOT?: Prisma.SplitRuleWhereInput | Prisma.SplitRuleWhereInput[];
    userId?: Prisma.StringFilter<"SplitRule"> | string;
    name?: Prisma.StringFilter<"SplitRule"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitRule"> | $Enums.SplitMethod;
    fixedMinor?: Prisma.BigIntNullableFilter<"SplitRule"> | bigint | number | null;
    percentageBps?: Prisma.IntNullableFilter<"SplitRule"> | number | null;
    priority?: Prisma.IntFilter<"SplitRule"> | number;
    isActive?: Prisma.BoolFilter<"SplitRule"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    wallet?: Prisma.XOR<Prisma.WalletNullableScalarRelationFilter, Prisma.WalletWhereInput> | null;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryNullableScalarRelationFilter, Prisma.BeneficiaryWhereInput> | null;
    allocations?: Prisma.SplitAllocationListRelationFilter;
}, "id" | "walletId" | "beneficiaryId">;
export type SplitRuleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    fixedMinor?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentageBps?: Prisma.SortOrderInput | Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    walletId?: Prisma.SortOrderInput | Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SplitRuleCountOrderByAggregateInput;
    _avg?: Prisma.SplitRuleAvgOrderByAggregateInput;
    _max?: Prisma.SplitRuleMaxOrderByAggregateInput;
    _min?: Prisma.SplitRuleMinOrderByAggregateInput;
    _sum?: Prisma.SplitRuleSumOrderByAggregateInput;
};
export type SplitRuleScalarWhereWithAggregatesInput = {
    AND?: Prisma.SplitRuleScalarWhereWithAggregatesInput | Prisma.SplitRuleScalarWhereWithAggregatesInput[];
    OR?: Prisma.SplitRuleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SplitRuleScalarWhereWithAggregatesInput | Prisma.SplitRuleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SplitRule"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"SplitRule"> | string;
    name?: Prisma.StringWithAggregatesFilter<"SplitRule"> | string;
    method?: Prisma.EnumSplitMethodWithAggregatesFilter<"SplitRule"> | $Enums.SplitMethod;
    fixedMinor?: Prisma.BigIntNullableWithAggregatesFilter<"SplitRule"> | bigint | number | null;
    percentageBps?: Prisma.IntNullableWithAggregatesFilter<"SplitRule"> | number | null;
    priority?: Prisma.IntWithAggregatesFilter<"SplitRule"> | number;
    isActive?: Prisma.BoolWithAggregatesFilter<"SplitRule"> | boolean;
    walletId?: Prisma.StringNullableWithAggregatesFilter<"SplitRule"> | string | null;
    beneficiaryId?: Prisma.StringNullableWithAggregatesFilter<"SplitRule"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SplitRule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SplitRule"> | Date | string;
};
export type SplitRuleCreateInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSplitRulesInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutSplitRuleInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutSplitRuleInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutRuleInput;
};
export type SplitRuleUncheckedCreateInput = {
    id?: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutRuleInput;
};
export type SplitRuleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitRulesNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutSplitRuleNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutSplitRuleNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleCreateManyInput = {
    id?: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitRuleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitRuleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitRuleListRelationFilter = {
    every?: Prisma.SplitRuleWhereInput;
    some?: Prisma.SplitRuleWhereInput;
    none?: Prisma.SplitRuleWhereInput;
};
export type SplitRuleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SplitRuleNullableScalarRelationFilter = {
    is?: Prisma.SplitRuleWhereInput | null;
    isNot?: Prisma.SplitRuleWhereInput | null;
};
export type SplitRuleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    fixedMinor?: Prisma.SortOrder;
    percentageBps?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    walletId?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitRuleAvgOrderByAggregateInput = {
    fixedMinor?: Prisma.SortOrder;
    percentageBps?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
};
export type SplitRuleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    fixedMinor?: Prisma.SortOrder;
    percentageBps?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    walletId?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitRuleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    fixedMinor?: Prisma.SortOrder;
    percentageBps?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    walletId?: Prisma.SortOrder;
    beneficiaryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SplitRuleSumOrderByAggregateInput = {
    fixedMinor?: Prisma.SortOrder;
    percentageBps?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
};
export type SplitRuleCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput> | Prisma.SplitRuleCreateWithoutUserInput[] | Prisma.SplitRuleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutUserInput | Prisma.SplitRuleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SplitRuleCreateManyUserInputEnvelope;
    connect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
};
export type SplitRuleUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput> | Prisma.SplitRuleCreateWithoutUserInput[] | Prisma.SplitRuleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutUserInput | Prisma.SplitRuleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SplitRuleCreateManyUserInputEnvelope;
    connect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
};
export type SplitRuleUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput> | Prisma.SplitRuleCreateWithoutUserInput[] | Prisma.SplitRuleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutUserInput | Prisma.SplitRuleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SplitRuleUpsertWithWhereUniqueWithoutUserInput | Prisma.SplitRuleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SplitRuleCreateManyUserInputEnvelope;
    set?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    disconnect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    delete?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    connect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    update?: Prisma.SplitRuleUpdateWithWhereUniqueWithoutUserInput | Prisma.SplitRuleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SplitRuleUpdateManyWithWhereWithoutUserInput | Prisma.SplitRuleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SplitRuleScalarWhereInput | Prisma.SplitRuleScalarWhereInput[];
};
export type SplitRuleUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput> | Prisma.SplitRuleCreateWithoutUserInput[] | Prisma.SplitRuleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutUserInput | Prisma.SplitRuleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SplitRuleUpsertWithWhereUniqueWithoutUserInput | Prisma.SplitRuleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SplitRuleCreateManyUserInputEnvelope;
    set?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    disconnect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    delete?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    connect?: Prisma.SplitRuleWhereUniqueInput | Prisma.SplitRuleWhereUniqueInput[];
    update?: Prisma.SplitRuleUpdateWithWhereUniqueWithoutUserInput | Prisma.SplitRuleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SplitRuleUpdateManyWithWhereWithoutUserInput | Prisma.SplitRuleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SplitRuleScalarWhereInput | Prisma.SplitRuleScalarWhereInput[];
};
export type SplitRuleCreateNestedOneWithoutWalletInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutWalletInput;
    connect?: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUncheckedCreateNestedOneWithoutWalletInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutWalletInput;
    connect?: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUpdateOneWithoutWalletNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutWalletInput;
    upsert?: Prisma.SplitRuleUpsertWithoutWalletInput;
    disconnect?: Prisma.SplitRuleWhereInput | boolean;
    delete?: Prisma.SplitRuleWhereInput | boolean;
    connect?: Prisma.SplitRuleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitRuleUpdateToOneWithWhereWithoutWalletInput, Prisma.SplitRuleUpdateWithoutWalletInput>, Prisma.SplitRuleUncheckedUpdateWithoutWalletInput>;
};
export type SplitRuleUncheckedUpdateOneWithoutWalletNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutWalletInput;
    upsert?: Prisma.SplitRuleUpsertWithoutWalletInput;
    disconnect?: Prisma.SplitRuleWhereInput | boolean;
    delete?: Prisma.SplitRuleWhereInput | boolean;
    connect?: Prisma.SplitRuleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitRuleUpdateToOneWithWhereWithoutWalletInput, Prisma.SplitRuleUpdateWithoutWalletInput>, Prisma.SplitRuleUncheckedUpdateWithoutWalletInput>;
};
export type SplitRuleCreateNestedOneWithoutBeneficiaryInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutBeneficiaryInput;
    connect?: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUncheckedCreateNestedOneWithoutBeneficiaryInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutBeneficiaryInput;
    connect?: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUpdateOneWithoutBeneficiaryNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutBeneficiaryInput;
    upsert?: Prisma.SplitRuleUpsertWithoutBeneficiaryInput;
    disconnect?: Prisma.SplitRuleWhereInput | boolean;
    delete?: Prisma.SplitRuleWhereInput | boolean;
    connect?: Prisma.SplitRuleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitRuleUpdateToOneWithWhereWithoutBeneficiaryInput, Prisma.SplitRuleUpdateWithoutBeneficiaryInput>, Prisma.SplitRuleUncheckedUpdateWithoutBeneficiaryInput>;
};
export type SplitRuleUncheckedUpdateOneWithoutBeneficiaryNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutBeneficiaryInput;
    upsert?: Prisma.SplitRuleUpsertWithoutBeneficiaryInput;
    disconnect?: Prisma.SplitRuleWhereInput | boolean;
    delete?: Prisma.SplitRuleWhereInput | boolean;
    connect?: Prisma.SplitRuleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitRuleUpdateToOneWithWhereWithoutBeneficiaryInput, Prisma.SplitRuleUpdateWithoutBeneficiaryInput>, Prisma.SplitRuleUncheckedUpdateWithoutBeneficiaryInput>;
};
export type EnumSplitMethodFieldUpdateOperationsInput = {
    set?: $Enums.SplitMethod;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SplitRuleCreateNestedOneWithoutAllocationsInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutAllocationsInput, Prisma.SplitRuleUncheckedCreateWithoutAllocationsInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutAllocationsInput;
    connect?: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUpdateOneWithoutAllocationsNestedInput = {
    create?: Prisma.XOR<Prisma.SplitRuleCreateWithoutAllocationsInput, Prisma.SplitRuleUncheckedCreateWithoutAllocationsInput>;
    connectOrCreate?: Prisma.SplitRuleCreateOrConnectWithoutAllocationsInput;
    upsert?: Prisma.SplitRuleUpsertWithoutAllocationsInput;
    disconnect?: Prisma.SplitRuleWhereInput | boolean;
    delete?: Prisma.SplitRuleWhereInput | boolean;
    connect?: Prisma.SplitRuleWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SplitRuleUpdateToOneWithWhereWithoutAllocationsInput, Prisma.SplitRuleUpdateWithoutAllocationsInput>, Prisma.SplitRuleUncheckedUpdateWithoutAllocationsInput>;
};
export type SplitRuleCreateWithoutUserInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    wallet?: Prisma.WalletCreateNestedOneWithoutSplitRuleInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutSplitRuleInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutRuleInput;
};
export type SplitRuleUncheckedCreateWithoutUserInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutRuleInput;
};
export type SplitRuleCreateOrConnectWithoutUserInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput>;
};
export type SplitRuleCreateManyUserInputEnvelope = {
    data: Prisma.SplitRuleCreateManyUserInput | Prisma.SplitRuleCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SplitRuleUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    update: Prisma.XOR<Prisma.SplitRuleUpdateWithoutUserInput, Prisma.SplitRuleUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutUserInput, Prisma.SplitRuleUncheckedCreateWithoutUserInput>;
};
export type SplitRuleUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    data: Prisma.XOR<Prisma.SplitRuleUpdateWithoutUserInput, Prisma.SplitRuleUncheckedUpdateWithoutUserInput>;
};
export type SplitRuleUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SplitRuleScalarWhereInput;
    data: Prisma.XOR<Prisma.SplitRuleUpdateManyMutationInput, Prisma.SplitRuleUncheckedUpdateManyWithoutUserInput>;
};
export type SplitRuleScalarWhereInput = {
    AND?: Prisma.SplitRuleScalarWhereInput | Prisma.SplitRuleScalarWhereInput[];
    OR?: Prisma.SplitRuleScalarWhereInput[];
    NOT?: Prisma.SplitRuleScalarWhereInput | Prisma.SplitRuleScalarWhereInput[];
    id?: Prisma.StringFilter<"SplitRule"> | string;
    userId?: Prisma.StringFilter<"SplitRule"> | string;
    name?: Prisma.StringFilter<"SplitRule"> | string;
    method?: Prisma.EnumSplitMethodFilter<"SplitRule"> | $Enums.SplitMethod;
    fixedMinor?: Prisma.BigIntNullableFilter<"SplitRule"> | bigint | number | null;
    percentageBps?: Prisma.IntNullableFilter<"SplitRule"> | number | null;
    priority?: Prisma.IntFilter<"SplitRule"> | number;
    isActive?: Prisma.BoolFilter<"SplitRule"> | boolean;
    walletId?: Prisma.StringNullableFilter<"SplitRule"> | string | null;
    beneficiaryId?: Prisma.StringNullableFilter<"SplitRule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SplitRule"> | Date | string;
};
export type SplitRuleCreateWithoutWalletInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSplitRulesInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutSplitRuleInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutRuleInput;
};
export type SplitRuleUncheckedCreateWithoutWalletInput = {
    id?: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutRuleInput;
};
export type SplitRuleCreateOrConnectWithoutWalletInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
};
export type SplitRuleUpsertWithoutWalletInput = {
    update: Prisma.XOR<Prisma.SplitRuleUpdateWithoutWalletInput, Prisma.SplitRuleUncheckedUpdateWithoutWalletInput>;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutWalletInput, Prisma.SplitRuleUncheckedCreateWithoutWalletInput>;
    where?: Prisma.SplitRuleWhereInput;
};
export type SplitRuleUpdateToOneWithWhereWithoutWalletInput = {
    where?: Prisma.SplitRuleWhereInput;
    data: Prisma.XOR<Prisma.SplitRuleUpdateWithoutWalletInput, Prisma.SplitRuleUncheckedUpdateWithoutWalletInput>;
};
export type SplitRuleUpdateWithoutWalletInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitRulesNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutSplitRuleNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleUncheckedUpdateWithoutWalletInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleCreateWithoutBeneficiaryInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSplitRulesInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutSplitRuleInput;
    allocations?: Prisma.SplitAllocationCreateNestedManyWithoutRuleInput;
};
export type SplitRuleUncheckedCreateWithoutBeneficiaryInput = {
    id?: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    allocations?: Prisma.SplitAllocationUncheckedCreateNestedManyWithoutRuleInput;
};
export type SplitRuleCreateOrConnectWithoutBeneficiaryInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
};
export type SplitRuleUpsertWithoutBeneficiaryInput = {
    update: Prisma.XOR<Prisma.SplitRuleUpdateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedUpdateWithoutBeneficiaryInput>;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedCreateWithoutBeneficiaryInput>;
    where?: Prisma.SplitRuleWhereInput;
};
export type SplitRuleUpdateToOneWithWhereWithoutBeneficiaryInput = {
    where?: Prisma.SplitRuleWhereInput;
    data: Prisma.XOR<Prisma.SplitRuleUpdateWithoutBeneficiaryInput, Prisma.SplitRuleUncheckedUpdateWithoutBeneficiaryInput>;
};
export type SplitRuleUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitRulesNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutSplitRuleNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleUncheckedUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleCreateWithoutAllocationsInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSplitRulesInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutSplitRuleInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutSplitRuleInput;
};
export type SplitRuleUncheckedCreateWithoutAllocationsInput = {
    id?: string;
    userId: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitRuleCreateOrConnectWithoutAllocationsInput = {
    where: Prisma.SplitRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutAllocationsInput, Prisma.SplitRuleUncheckedCreateWithoutAllocationsInput>;
};
export type SplitRuleUpsertWithoutAllocationsInput = {
    update: Prisma.XOR<Prisma.SplitRuleUpdateWithoutAllocationsInput, Prisma.SplitRuleUncheckedUpdateWithoutAllocationsInput>;
    create: Prisma.XOR<Prisma.SplitRuleCreateWithoutAllocationsInput, Prisma.SplitRuleUncheckedCreateWithoutAllocationsInput>;
    where?: Prisma.SplitRuleWhereInput;
};
export type SplitRuleUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: Prisma.SplitRuleWhereInput;
    data: Prisma.XOR<Prisma.SplitRuleUpdateWithoutAllocationsInput, Prisma.SplitRuleUncheckedUpdateWithoutAllocationsInput>;
};
export type SplitRuleUpdateWithoutAllocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSplitRulesNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutSplitRuleNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutSplitRuleNestedInput;
};
export type SplitRuleUncheckedUpdateWithoutAllocationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitRuleCreateManyUserInput = {
    id?: string;
    name: string;
    method: $Enums.SplitMethod;
    fixedMinor?: bigint | number | null;
    percentageBps?: number | null;
    priority?: number;
    isActive?: boolean;
    walletId?: string | null;
    beneficiaryId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SplitRuleUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    wallet?: Prisma.WalletUpdateOneWithoutSplitRuleNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutSplitRuleNestedInput;
    allocations?: Prisma.SplitAllocationUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    allocations?: Prisma.SplitAllocationUncheckedUpdateManyWithoutRuleNestedInput;
};
export type SplitRuleUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    method?: Prisma.EnumSplitMethodFieldUpdateOperationsInput | $Enums.SplitMethod;
    fixedMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    percentageBps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    walletId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    beneficiaryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SplitRuleCountOutputType = {
    allocations: number;
};
export type SplitRuleCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    allocations?: boolean | SplitRuleCountOutputTypeCountAllocationsArgs;
};
export type SplitRuleCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleCountOutputTypeSelect<ExtArgs> | null;
};
export type SplitRuleCountOutputTypeCountAllocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitAllocationWhereInput;
};
export type SplitRuleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    method?: boolean;
    fixedMinor?: boolean;
    percentageBps?: boolean;
    priority?: boolean;
    isActive?: boolean;
    walletId?: boolean;
    beneficiaryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
    allocations?: boolean | Prisma.SplitRule$allocationsArgs<ExtArgs>;
    _count?: boolean | Prisma.SplitRuleCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["splitRule"]>;
export type SplitRuleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    method?: boolean;
    fixedMinor?: boolean;
    percentageBps?: boolean;
    priority?: boolean;
    isActive?: boolean;
    walletId?: boolean;
    beneficiaryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
}, ExtArgs["result"]["splitRule"]>;
export type SplitRuleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    method?: boolean;
    fixedMinor?: boolean;
    percentageBps?: boolean;
    priority?: boolean;
    isActive?: boolean;
    walletId?: boolean;
    beneficiaryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
}, ExtArgs["result"]["splitRule"]>;
export type SplitRuleSelectScalar = {
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    method?: boolean;
    fixedMinor?: boolean;
    percentageBps?: boolean;
    priority?: boolean;
    isActive?: boolean;
    walletId?: boolean;
    beneficiaryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SplitRuleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "name" | "method" | "fixedMinor" | "percentageBps" | "priority" | "isActive" | "walletId" | "beneficiaryId" | "createdAt" | "updatedAt", ExtArgs["result"]["splitRule"]>;
export type SplitRuleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
    allocations?: boolean | Prisma.SplitRule$allocationsArgs<ExtArgs>;
    _count?: boolean | Prisma.SplitRuleCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SplitRuleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
};
export type SplitRuleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    wallet?: boolean | Prisma.SplitRule$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.SplitRule$beneficiaryArgs<ExtArgs>;
};
export type $SplitRulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SplitRule";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        wallet: Prisma.$WalletPayload<ExtArgs> | null;
        beneficiary: Prisma.$BeneficiaryPayload<ExtArgs> | null;
        allocations: Prisma.$SplitAllocationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        name: string;
        method: $Enums.SplitMethod;
        fixedMinor: bigint | null;
        percentageBps: number | null;
        priority: number;
        isActive: boolean;
        walletId: string | null;
        beneficiaryId: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["splitRule"]>;
    composites: {};
};
export type SplitRuleGetPayload<S extends boolean | null | undefined | SplitRuleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SplitRulePayload, S>;
export type SplitRuleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SplitRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SplitRuleCountAggregateInputType | true;
};
export interface SplitRuleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SplitRule'];
        meta: {
            name: 'SplitRule';
        };
    };
    findUnique<T extends SplitRuleFindUniqueArgs>(args: Prisma.SelectSubset<T, SplitRuleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SplitRuleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SplitRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SplitRuleFindFirstArgs>(args?: Prisma.SelectSubset<T, SplitRuleFindFirstArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SplitRuleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SplitRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SplitRuleFindManyArgs>(args?: Prisma.SelectSubset<T, SplitRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SplitRuleCreateArgs>(args: Prisma.SelectSubset<T, SplitRuleCreateArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SplitRuleCreateManyArgs>(args?: Prisma.SelectSubset<T, SplitRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SplitRuleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SplitRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SplitRuleDeleteArgs>(args: Prisma.SelectSubset<T, SplitRuleDeleteArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SplitRuleUpdateArgs>(args: Prisma.SelectSubset<T, SplitRuleUpdateArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SplitRuleDeleteManyArgs>(args?: Prisma.SelectSubset<T, SplitRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SplitRuleUpdateManyArgs>(args: Prisma.SelectSubset<T, SplitRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SplitRuleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SplitRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SplitRuleUpsertArgs>(args: Prisma.SelectSubset<T, SplitRuleUpsertArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SplitRuleCountArgs>(args?: Prisma.Subset<T, SplitRuleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SplitRuleCountAggregateOutputType> : number>;
    aggregate<T extends SplitRuleAggregateArgs>(args: Prisma.Subset<T, SplitRuleAggregateArgs>): Prisma.PrismaPromise<GetSplitRuleAggregateType<T>>;
    groupBy<T extends SplitRuleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SplitRuleGroupByArgs['orderBy'];
    } : {
        orderBy?: SplitRuleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SplitRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSplitRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SplitRuleFieldRefs;
}
export interface Prisma__SplitRuleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    wallet<T extends Prisma.SplitRule$walletArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitRule$walletArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    beneficiary<T extends Prisma.SplitRule$beneficiaryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitRule$beneficiaryArgs<ExtArgs>>): Prisma.Prisma__BeneficiaryClient<runtime.Types.Result.GetResult<Prisma.$BeneficiaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    allocations<T extends Prisma.SplitRule$allocationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SplitRule$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitAllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SplitRuleFieldRefs {
    readonly id: Prisma.FieldRef<"SplitRule", 'String'>;
    readonly userId: Prisma.FieldRef<"SplitRule", 'String'>;
    readonly name: Prisma.FieldRef<"SplitRule", 'String'>;
    readonly method: Prisma.FieldRef<"SplitRule", 'SplitMethod'>;
    readonly fixedMinor: Prisma.FieldRef<"SplitRule", 'BigInt'>;
    readonly percentageBps: Prisma.FieldRef<"SplitRule", 'Int'>;
    readonly priority: Prisma.FieldRef<"SplitRule", 'Int'>;
    readonly isActive: Prisma.FieldRef<"SplitRule", 'Boolean'>;
    readonly walletId: Prisma.FieldRef<"SplitRule", 'String'>;
    readonly beneficiaryId: Prisma.FieldRef<"SplitRule", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SplitRule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SplitRule", 'DateTime'>;
}
export type SplitRuleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where?: Prisma.SplitRuleWhereInput;
    orderBy?: Prisma.SplitRuleOrderByWithRelationInput | Prisma.SplitRuleOrderByWithRelationInput[];
    cursor?: Prisma.SplitRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitRuleScalarFieldEnum | Prisma.SplitRuleScalarFieldEnum[];
};
export type SplitRuleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where?: Prisma.SplitRuleWhereInput;
    orderBy?: Prisma.SplitRuleOrderByWithRelationInput | Prisma.SplitRuleOrderByWithRelationInput[];
    cursor?: Prisma.SplitRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitRuleScalarFieldEnum | Prisma.SplitRuleScalarFieldEnum[];
};
export type SplitRuleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where?: Prisma.SplitRuleWhereInput;
    orderBy?: Prisma.SplitRuleOrderByWithRelationInput | Prisma.SplitRuleOrderByWithRelationInput[];
    cursor?: Prisma.SplitRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SplitRuleScalarFieldEnum | Prisma.SplitRuleScalarFieldEnum[];
};
export type SplitRuleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitRuleCreateInput, Prisma.SplitRuleUncheckedCreateInput>;
};
export type SplitRuleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SplitRuleCreateManyInput | Prisma.SplitRuleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SplitRuleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    data: Prisma.SplitRuleCreateManyInput | Prisma.SplitRuleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SplitRuleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SplitRuleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitRuleUpdateInput, Prisma.SplitRuleUncheckedUpdateInput>;
    where: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SplitRuleUpdateManyMutationInput, Prisma.SplitRuleUncheckedUpdateManyInput>;
    where?: Prisma.SplitRuleWhereInput;
    limit?: number;
};
export type SplitRuleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SplitRuleUpdateManyMutationInput, Prisma.SplitRuleUncheckedUpdateManyInput>;
    where?: Prisma.SplitRuleWhereInput;
    limit?: number;
    include?: Prisma.SplitRuleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SplitRuleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where: Prisma.SplitRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SplitRuleCreateInput, Prisma.SplitRuleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SplitRuleUpdateInput, Prisma.SplitRuleUncheckedUpdateInput>;
};
export type SplitRuleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where: Prisma.SplitRuleWhereUniqueInput;
};
export type SplitRuleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitRuleWhereInput;
    limit?: number;
};
export type SplitRule$walletArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where?: Prisma.WalletWhereInput;
};
export type SplitRule$beneficiaryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BeneficiarySelect<ExtArgs> | null;
    omit?: Prisma.BeneficiaryOmit<ExtArgs> | null;
    include?: Prisma.BeneficiaryInclude<ExtArgs> | null;
    where?: Prisma.BeneficiaryWhereInput;
};
export type SplitRule$allocationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SplitRuleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
};
