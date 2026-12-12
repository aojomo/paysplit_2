import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type WalletModel = runtime.Types.Result.DefaultSelection<Prisma.$WalletPayload>;
export type AggregateWallet = {
    _count: WalletCountAggregateOutputType | null;
    _avg: WalletAvgAggregateOutputType | null;
    _sum: WalletSumAggregateOutputType | null;
    _min: WalletMinAggregateOutputType | null;
    _max: WalletMaxAggregateOutputType | null;
};
export type WalletAvgAggregateOutputType = {
    targetMinor: number | null;
};
export type WalletSumAggregateOutputType = {
    targetMinor: bigint | null;
};
export type WalletMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    category: string | null;
    description: string | null;
    targetMinor: bigint | null;
    currency: string | null;
    isArchived: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerAccountId: string | null;
};
export type WalletMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    category: string | null;
    description: string | null;
    targetMinor: bigint | null;
    currency: string | null;
    isArchived: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerAccountId: string | null;
};
export type WalletCountAggregateOutputType = {
    id: number;
    userId: number;
    name: number;
    category: number;
    description: number;
    targetMinor: number;
    currency: number;
    isArchived: number;
    createdAt: number;
    updatedAt: number;
    ledgerAccountId: number;
    _all: number;
};
export type WalletAvgAggregateInputType = {
    targetMinor?: true;
};
export type WalletSumAggregateInputType = {
    targetMinor?: true;
};
export type WalletMinAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    category?: true;
    description?: true;
    targetMinor?: true;
    currency?: true;
    isArchived?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
};
export type WalletMaxAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    category?: true;
    description?: true;
    targetMinor?: true;
    currency?: true;
    isArchived?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
};
export type WalletCountAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    category?: true;
    description?: true;
    targetMinor?: true;
    currency?: true;
    isArchived?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
    _all?: true;
};
export type WalletAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithRelationInput | Prisma.WalletOrderByWithRelationInput[];
    cursor?: Prisma.WalletWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | WalletCountAggregateInputType;
    _avg?: WalletAvgAggregateInputType;
    _sum?: WalletSumAggregateInputType;
    _min?: WalletMinAggregateInputType;
    _max?: WalletMaxAggregateInputType;
};
export type GetWalletAggregateType<T extends WalletAggregateArgs> = {
    [P in keyof T & keyof AggregateWallet]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateWallet[P]> : Prisma.GetScalarType<T[P], AggregateWallet[P]>;
};
export type WalletGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithAggregationInput | Prisma.WalletOrderByWithAggregationInput[];
    by: Prisma.WalletScalarFieldEnum[] | Prisma.WalletScalarFieldEnum;
    having?: Prisma.WalletScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: WalletCountAggregateInputType | true;
    _avg?: WalletAvgAggregateInputType;
    _sum?: WalletSumAggregateInputType;
    _min?: WalletMinAggregateInputType;
    _max?: WalletMaxAggregateInputType;
};
export type WalletGroupByOutputType = {
    id: string;
    userId: string;
    name: string;
    category: string;
    description: string | null;
    targetMinor: bigint | null;
    currency: string;
    isArchived: boolean;
    createdAt: Date;
    updatedAt: Date;
    ledgerAccountId: string | null;
    _count: WalletCountAggregateOutputType | null;
    _avg: WalletAvgAggregateOutputType | null;
    _sum: WalletSumAggregateOutputType | null;
    _min: WalletMinAggregateOutputType | null;
    _max: WalletMaxAggregateOutputType | null;
};
export type GetWalletGroupByPayload<T extends WalletGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<WalletGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof WalletGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], WalletGroupByOutputType[P]> : Prisma.GetScalarType<T[P], WalletGroupByOutputType[P]>;
}>>;
export type WalletWhereInput = {
    AND?: Prisma.WalletWhereInput | Prisma.WalletWhereInput[];
    OR?: Prisma.WalletWhereInput[];
    NOT?: Prisma.WalletWhereInput | Prisma.WalletWhereInput[];
    id?: Prisma.StringFilter<"Wallet"> | string;
    userId?: Prisma.StringFilter<"Wallet"> | string;
    name?: Prisma.StringFilter<"Wallet"> | string;
    category?: Prisma.StringFilter<"Wallet"> | string;
    description?: Prisma.StringNullableFilter<"Wallet"> | string | null;
    targetMinor?: Prisma.BigIntNullableFilter<"Wallet"> | bigint | number | null;
    currency?: Prisma.StringFilter<"Wallet"> | string;
    isArchived?: Prisma.BoolFilter<"Wallet"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    ledgerAccountId?: Prisma.StringNullableFilter<"Wallet"> | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    ledgerAccount?: Prisma.XOR<Prisma.LedgerAccountNullableScalarRelationFilter, Prisma.LedgerAccountWhereInput> | null;
    splitRule?: Prisma.XOR<Prisma.SplitRuleNullableScalarRelationFilter, Prisma.SplitRuleWhereInput> | null;
};
export type WalletOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    targetMinor?: Prisma.SortOrderInput | Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    ledgerAccount?: Prisma.LedgerAccountOrderByWithRelationInput;
    splitRule?: Prisma.SplitRuleOrderByWithRelationInput;
};
export type WalletWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    ledgerAccountId?: string;
    AND?: Prisma.WalletWhereInput | Prisma.WalletWhereInput[];
    OR?: Prisma.WalletWhereInput[];
    NOT?: Prisma.WalletWhereInput | Prisma.WalletWhereInput[];
    userId?: Prisma.StringFilter<"Wallet"> | string;
    name?: Prisma.StringFilter<"Wallet"> | string;
    category?: Prisma.StringFilter<"Wallet"> | string;
    description?: Prisma.StringNullableFilter<"Wallet"> | string | null;
    targetMinor?: Prisma.BigIntNullableFilter<"Wallet"> | bigint | number | null;
    currency?: Prisma.StringFilter<"Wallet"> | string;
    isArchived?: Prisma.BoolFilter<"Wallet"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    ledgerAccount?: Prisma.XOR<Prisma.LedgerAccountNullableScalarRelationFilter, Prisma.LedgerAccountWhereInput> | null;
    splitRule?: Prisma.XOR<Prisma.SplitRuleNullableScalarRelationFilter, Prisma.SplitRuleWhereInput> | null;
}, "id" | "ledgerAccountId">;
export type WalletOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    targetMinor?: Prisma.SortOrderInput | Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.WalletCountOrderByAggregateInput;
    _avg?: Prisma.WalletAvgOrderByAggregateInput;
    _max?: Prisma.WalletMaxOrderByAggregateInput;
    _min?: Prisma.WalletMinOrderByAggregateInput;
    _sum?: Prisma.WalletSumOrderByAggregateInput;
};
export type WalletScalarWhereWithAggregatesInput = {
    AND?: Prisma.WalletScalarWhereWithAggregatesInput | Prisma.WalletScalarWhereWithAggregatesInput[];
    OR?: Prisma.WalletScalarWhereWithAggregatesInput[];
    NOT?: Prisma.WalletScalarWhereWithAggregatesInput | Prisma.WalletScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Wallet"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"Wallet"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Wallet"> | string;
    category?: Prisma.StringWithAggregatesFilter<"Wallet"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Wallet"> | string | null;
    targetMinor?: Prisma.BigIntNullableWithAggregatesFilter<"Wallet"> | bigint | number | null;
    currency?: Prisma.StringWithAggregatesFilter<"Wallet"> | string;
    isArchived?: Prisma.BoolWithAggregatesFilter<"Wallet"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Wallet"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Wallet"> | Date | string;
    ledgerAccountId?: Prisma.StringNullableWithAggregatesFilter<"Wallet"> | string | null;
};
export type WalletCreateInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutWalletsInput;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutWalletInput;
    splitRule?: Prisma.SplitRuleCreateNestedOneWithoutWalletInput;
};
export type WalletUncheckedCreateInput = {
    id?: string;
    userId: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
    splitRule?: Prisma.SplitRuleUncheckedCreateNestedOneWithoutWalletInput;
};
export type WalletUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutWalletsNestedInput;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutWalletNestedInput;
    splitRule?: Prisma.SplitRuleUpdateOneWithoutWalletNestedInput;
};
export type WalletUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitRule?: Prisma.SplitRuleUncheckedUpdateOneWithoutWalletNestedInput;
};
export type WalletCreateManyInput = {
    id?: string;
    userId: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
};
export type WalletUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WalletUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type WalletListRelationFilter = {
    every?: Prisma.WalletWhereInput;
    some?: Prisma.WalletWhereInput;
    none?: Prisma.WalletWhereInput;
};
export type WalletOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type WalletCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type WalletAvgOrderByAggregateInput = {
    targetMinor?: Prisma.SortOrder;
};
export type WalletMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type WalletMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type WalletSumOrderByAggregateInput = {
    targetMinor?: Prisma.SortOrder;
};
export type WalletNullableScalarRelationFilter = {
    is?: Prisma.WalletWhereInput | null;
    isNot?: Prisma.WalletWhereInput | null;
};
export type WalletCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput> | Prisma.WalletCreateWithoutUserInput[] | Prisma.WalletUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutUserInput | Prisma.WalletCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.WalletCreateManyUserInputEnvelope;
    connect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
};
export type WalletUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput> | Prisma.WalletCreateWithoutUserInput[] | Prisma.WalletUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutUserInput | Prisma.WalletCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.WalletCreateManyUserInputEnvelope;
    connect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
};
export type WalletUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput> | Prisma.WalletCreateWithoutUserInput[] | Prisma.WalletUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutUserInput | Prisma.WalletCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.WalletUpsertWithWhereUniqueWithoutUserInput | Prisma.WalletUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.WalletCreateManyUserInputEnvelope;
    set?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    disconnect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    delete?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    connect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    update?: Prisma.WalletUpdateWithWhereUniqueWithoutUserInput | Prisma.WalletUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.WalletUpdateManyWithWhereWithoutUserInput | Prisma.WalletUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.WalletScalarWhereInput | Prisma.WalletScalarWhereInput[];
};
export type WalletUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput> | Prisma.WalletCreateWithoutUserInput[] | Prisma.WalletUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutUserInput | Prisma.WalletCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.WalletUpsertWithWhereUniqueWithoutUserInput | Prisma.WalletUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.WalletCreateManyUserInputEnvelope;
    set?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    disconnect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    delete?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    connect?: Prisma.WalletWhereUniqueInput | Prisma.WalletWhereUniqueInput[];
    update?: Prisma.WalletUpdateWithWhereUniqueWithoutUserInput | Prisma.WalletUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.WalletUpdateManyWithWhereWithoutUserInput | Prisma.WalletUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.WalletScalarWhereInput | Prisma.WalletScalarWhereInput[];
};
export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type WalletCreateNestedOneWithoutSplitRuleInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutSplitRuleInput, Prisma.WalletUncheckedCreateWithoutSplitRuleInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutSplitRuleInput;
    connect?: Prisma.WalletWhereUniqueInput;
};
export type WalletUpdateOneWithoutSplitRuleNestedInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutSplitRuleInput, Prisma.WalletUncheckedCreateWithoutSplitRuleInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutSplitRuleInput;
    upsert?: Prisma.WalletUpsertWithoutSplitRuleInput;
    disconnect?: Prisma.WalletWhereInput | boolean;
    delete?: Prisma.WalletWhereInput | boolean;
    connect?: Prisma.WalletWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WalletUpdateToOneWithWhereWithoutSplitRuleInput, Prisma.WalletUpdateWithoutSplitRuleInput>, Prisma.WalletUncheckedUpdateWithoutSplitRuleInput>;
};
export type WalletCreateNestedOneWithoutLedgerAccountInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutLedgerAccountInput;
    connect?: Prisma.WalletWhereUniqueInput;
};
export type WalletUncheckedCreateNestedOneWithoutLedgerAccountInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutLedgerAccountInput;
    connect?: Prisma.WalletWhereUniqueInput;
};
export type WalletUpdateOneWithoutLedgerAccountNestedInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutLedgerAccountInput;
    upsert?: Prisma.WalletUpsertWithoutLedgerAccountInput;
    disconnect?: Prisma.WalletWhereInput | boolean;
    delete?: Prisma.WalletWhereInput | boolean;
    connect?: Prisma.WalletWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WalletUpdateToOneWithWhereWithoutLedgerAccountInput, Prisma.WalletUpdateWithoutLedgerAccountInput>, Prisma.WalletUncheckedUpdateWithoutLedgerAccountInput>;
};
export type WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput = {
    create?: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.WalletCreateOrConnectWithoutLedgerAccountInput;
    upsert?: Prisma.WalletUpsertWithoutLedgerAccountInput;
    disconnect?: Prisma.WalletWhereInput | boolean;
    delete?: Prisma.WalletWhereInput | boolean;
    connect?: Prisma.WalletWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WalletUpdateToOneWithWhereWithoutLedgerAccountInput, Prisma.WalletUpdateWithoutLedgerAccountInput>, Prisma.WalletUncheckedUpdateWithoutLedgerAccountInput>;
};
export type WalletCreateWithoutUserInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutWalletInput;
    splitRule?: Prisma.SplitRuleCreateNestedOneWithoutWalletInput;
};
export type WalletUncheckedCreateWithoutUserInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
    splitRule?: Prisma.SplitRuleUncheckedCreateNestedOneWithoutWalletInput;
};
export type WalletCreateOrConnectWithoutUserInput = {
    where: Prisma.WalletWhereUniqueInput;
    create: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput>;
};
export type WalletCreateManyUserInputEnvelope = {
    data: Prisma.WalletCreateManyUserInput | Prisma.WalletCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type WalletUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.WalletWhereUniqueInput;
    update: Prisma.XOR<Prisma.WalletUpdateWithoutUserInput, Prisma.WalletUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.WalletCreateWithoutUserInput, Prisma.WalletUncheckedCreateWithoutUserInput>;
};
export type WalletUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.WalletWhereUniqueInput;
    data: Prisma.XOR<Prisma.WalletUpdateWithoutUserInput, Prisma.WalletUncheckedUpdateWithoutUserInput>;
};
export type WalletUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.WalletScalarWhereInput;
    data: Prisma.XOR<Prisma.WalletUpdateManyMutationInput, Prisma.WalletUncheckedUpdateManyWithoutUserInput>;
};
export type WalletScalarWhereInput = {
    AND?: Prisma.WalletScalarWhereInput | Prisma.WalletScalarWhereInput[];
    OR?: Prisma.WalletScalarWhereInput[];
    NOT?: Prisma.WalletScalarWhereInput | Prisma.WalletScalarWhereInput[];
    id?: Prisma.StringFilter<"Wallet"> | string;
    userId?: Prisma.StringFilter<"Wallet"> | string;
    name?: Prisma.StringFilter<"Wallet"> | string;
    category?: Prisma.StringFilter<"Wallet"> | string;
    description?: Prisma.StringNullableFilter<"Wallet"> | string | null;
    targetMinor?: Prisma.BigIntNullableFilter<"Wallet"> | bigint | number | null;
    currency?: Prisma.StringFilter<"Wallet"> | string;
    isArchived?: Prisma.BoolFilter<"Wallet"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Wallet"> | Date | string;
    ledgerAccountId?: Prisma.StringNullableFilter<"Wallet"> | string | null;
};
export type WalletCreateWithoutSplitRuleInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutWalletsInput;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutWalletInput;
};
export type WalletUncheckedCreateWithoutSplitRuleInput = {
    id?: string;
    userId: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
};
export type WalletCreateOrConnectWithoutSplitRuleInput = {
    where: Prisma.WalletWhereUniqueInput;
    create: Prisma.XOR<Prisma.WalletCreateWithoutSplitRuleInput, Prisma.WalletUncheckedCreateWithoutSplitRuleInput>;
};
export type WalletUpsertWithoutSplitRuleInput = {
    update: Prisma.XOR<Prisma.WalletUpdateWithoutSplitRuleInput, Prisma.WalletUncheckedUpdateWithoutSplitRuleInput>;
    create: Prisma.XOR<Prisma.WalletCreateWithoutSplitRuleInput, Prisma.WalletUncheckedCreateWithoutSplitRuleInput>;
    where?: Prisma.WalletWhereInput;
};
export type WalletUpdateToOneWithWhereWithoutSplitRuleInput = {
    where?: Prisma.WalletWhereInput;
    data: Prisma.XOR<Prisma.WalletUpdateWithoutSplitRuleInput, Prisma.WalletUncheckedUpdateWithoutSplitRuleInput>;
};
export type WalletUpdateWithoutSplitRuleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutWalletsNestedInput;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutWalletNestedInput;
};
export type WalletUncheckedUpdateWithoutSplitRuleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type WalletCreateWithoutLedgerAccountInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutWalletsInput;
    splitRule?: Prisma.SplitRuleCreateNestedOneWithoutWalletInput;
};
export type WalletUncheckedCreateWithoutLedgerAccountInput = {
    id?: string;
    userId: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    splitRule?: Prisma.SplitRuleUncheckedCreateNestedOneWithoutWalletInput;
};
export type WalletCreateOrConnectWithoutLedgerAccountInput = {
    where: Prisma.WalletWhereUniqueInput;
    create: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
};
export type WalletUpsertWithoutLedgerAccountInput = {
    update: Prisma.XOR<Prisma.WalletUpdateWithoutLedgerAccountInput, Prisma.WalletUncheckedUpdateWithoutLedgerAccountInput>;
    create: Prisma.XOR<Prisma.WalletCreateWithoutLedgerAccountInput, Prisma.WalletUncheckedCreateWithoutLedgerAccountInput>;
    where?: Prisma.WalletWhereInput;
};
export type WalletUpdateToOneWithWhereWithoutLedgerAccountInput = {
    where?: Prisma.WalletWhereInput;
    data: Prisma.XOR<Prisma.WalletUpdateWithoutLedgerAccountInput, Prisma.WalletUncheckedUpdateWithoutLedgerAccountInput>;
};
export type WalletUpdateWithoutLedgerAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutWalletsNestedInput;
    splitRule?: Prisma.SplitRuleUpdateOneWithoutWalletNestedInput;
};
export type WalletUncheckedUpdateWithoutLedgerAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitRule?: Prisma.SplitRuleUncheckedUpdateOneWithoutWalletNestedInput;
};
export type WalletCreateManyUserInput = {
    id?: string;
    name: string;
    category: string;
    description?: string | null;
    targetMinor?: bigint | number | null;
    currency?: string;
    isArchived?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
};
export type WalletUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutWalletNestedInput;
    splitRule?: Prisma.SplitRuleUpdateOneWithoutWalletNestedInput;
};
export type WalletUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    splitRule?: Prisma.SplitRuleUncheckedUpdateOneWithoutWalletNestedInput;
};
export type WalletUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetMinor?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type WalletSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    category?: boolean;
    description?: boolean;
    targetMinor?: boolean;
    currency?: boolean;
    isArchived?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
    splitRule?: boolean | Prisma.Wallet$splitRuleArgs<ExtArgs>;
}, ExtArgs["result"]["wallet"]>;
export type WalletSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    category?: boolean;
    description?: boolean;
    targetMinor?: boolean;
    currency?: boolean;
    isArchived?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
}, ExtArgs["result"]["wallet"]>;
export type WalletSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    category?: boolean;
    description?: boolean;
    targetMinor?: boolean;
    currency?: boolean;
    isArchived?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
}, ExtArgs["result"]["wallet"]>;
export type WalletSelectScalar = {
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    category?: boolean;
    description?: boolean;
    targetMinor?: boolean;
    currency?: boolean;
    isArchived?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
};
export type WalletOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "name" | "category" | "description" | "targetMinor" | "currency" | "isArchived" | "createdAt" | "updatedAt" | "ledgerAccountId", ExtArgs["result"]["wallet"]>;
export type WalletInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
    splitRule?: boolean | Prisma.Wallet$splitRuleArgs<ExtArgs>;
};
export type WalletIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
};
export type WalletIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.Wallet$ledgerAccountArgs<ExtArgs>;
};
export type $WalletPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Wallet";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        ledgerAccount: Prisma.$LedgerAccountPayload<ExtArgs> | null;
        splitRule: Prisma.$SplitRulePayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        name: string;
        category: string;
        description: string | null;
        targetMinor: bigint | null;
        currency: string;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
        ledgerAccountId: string | null;
    }, ExtArgs["result"]["wallet"]>;
    composites: {};
};
export type WalletGetPayload<S extends boolean | null | undefined | WalletDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$WalletPayload, S>;
export type WalletCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<WalletFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: WalletCountAggregateInputType | true;
};
export interface WalletDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Wallet'];
        meta: {
            name: 'Wallet';
        };
    };
    findUnique<T extends WalletFindUniqueArgs>(args: Prisma.SelectSubset<T, WalletFindUniqueArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends WalletFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, WalletFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends WalletFindFirstArgs>(args?: Prisma.SelectSubset<T, WalletFindFirstArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends WalletFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, WalletFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends WalletFindManyArgs>(args?: Prisma.SelectSubset<T, WalletFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends WalletCreateArgs>(args: Prisma.SelectSubset<T, WalletCreateArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends WalletCreateManyArgs>(args?: Prisma.SelectSubset<T, WalletCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends WalletCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, WalletCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends WalletDeleteArgs>(args: Prisma.SelectSubset<T, WalletDeleteArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends WalletUpdateArgs>(args: Prisma.SelectSubset<T, WalletUpdateArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends WalletDeleteManyArgs>(args?: Prisma.SelectSubset<T, WalletDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends WalletUpdateManyArgs>(args: Prisma.SelectSubset<T, WalletUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends WalletUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, WalletUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends WalletUpsertArgs>(args: Prisma.SelectSubset<T, WalletUpsertArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends WalletCountArgs>(args?: Prisma.Subset<T, WalletCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], WalletCountAggregateOutputType> : number>;
    aggregate<T extends WalletAggregateArgs>(args: Prisma.Subset<T, WalletAggregateArgs>): Prisma.PrismaPromise<GetWalletAggregateType<T>>;
    groupBy<T extends WalletGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: WalletGroupByArgs['orderBy'];
    } : {
        orderBy?: WalletGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, WalletGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWalletGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: WalletFieldRefs;
}
export interface Prisma__WalletClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    ledgerAccount<T extends Prisma.Wallet$ledgerAccountArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Wallet$ledgerAccountArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    splitRule<T extends Prisma.Wallet$splitRuleArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Wallet$splitRuleArgs<ExtArgs>>): Prisma.Prisma__SplitRuleClient<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface WalletFieldRefs {
    readonly id: Prisma.FieldRef<"Wallet", 'String'>;
    readonly userId: Prisma.FieldRef<"Wallet", 'String'>;
    readonly name: Prisma.FieldRef<"Wallet", 'String'>;
    readonly category: Prisma.FieldRef<"Wallet", 'String'>;
    readonly description: Prisma.FieldRef<"Wallet", 'String'>;
    readonly targetMinor: Prisma.FieldRef<"Wallet", 'BigInt'>;
    readonly currency: Prisma.FieldRef<"Wallet", 'String'>;
    readonly isArchived: Prisma.FieldRef<"Wallet", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Wallet", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Wallet", 'DateTime'>;
    readonly ledgerAccountId: Prisma.FieldRef<"Wallet", 'String'>;
}
export type WalletFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where: Prisma.WalletWhereUniqueInput;
};
export type WalletFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where: Prisma.WalletWhereUniqueInput;
};
export type WalletFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithRelationInput | Prisma.WalletOrderByWithRelationInput[];
    cursor?: Prisma.WalletWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WalletScalarFieldEnum | Prisma.WalletScalarFieldEnum[];
};
export type WalletFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithRelationInput | Prisma.WalletOrderByWithRelationInput[];
    cursor?: Prisma.WalletWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WalletScalarFieldEnum | Prisma.WalletScalarFieldEnum[];
};
export type WalletFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithRelationInput | Prisma.WalletOrderByWithRelationInput[];
    cursor?: Prisma.WalletWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WalletScalarFieldEnum | Prisma.WalletScalarFieldEnum[];
};
export type WalletCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WalletCreateInput, Prisma.WalletUncheckedCreateInput>;
};
export type WalletCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.WalletCreateManyInput | Prisma.WalletCreateManyInput[];
    skipDuplicates?: boolean;
};
export type WalletCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    data: Prisma.WalletCreateManyInput | Prisma.WalletCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.WalletIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type WalletUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WalletUpdateInput, Prisma.WalletUncheckedUpdateInput>;
    where: Prisma.WalletWhereUniqueInput;
};
export type WalletUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.WalletUpdateManyMutationInput, Prisma.WalletUncheckedUpdateManyInput>;
    where?: Prisma.WalletWhereInput;
    limit?: number;
};
export type WalletUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WalletUpdateManyMutationInput, Prisma.WalletUncheckedUpdateManyInput>;
    where?: Prisma.WalletWhereInput;
    limit?: number;
    include?: Prisma.WalletIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type WalletUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where: Prisma.WalletWhereUniqueInput;
    create: Prisma.XOR<Prisma.WalletCreateInput, Prisma.WalletUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.WalletUpdateInput, Prisma.WalletUncheckedUpdateInput>;
};
export type WalletDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where: Prisma.WalletWhereUniqueInput;
};
export type WalletDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WalletWhereInput;
    limit?: number;
};
export type Wallet$ledgerAccountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where?: Prisma.LedgerAccountWhereInput;
};
export type Wallet$splitRuleArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitRuleSelect<ExtArgs> | null;
    omit?: Prisma.SplitRuleOmit<ExtArgs> | null;
    include?: Prisma.SplitRuleInclude<ExtArgs> | null;
    where?: Prisma.SplitRuleWhereInput;
};
export type WalletDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
};
