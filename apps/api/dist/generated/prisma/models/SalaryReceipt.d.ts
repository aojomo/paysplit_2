import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SalaryReceiptModel = runtime.Types.Result.DefaultSelection<Prisma.$SalaryReceiptPayload>;
export type AggregateSalaryReceipt = {
    _count: SalaryReceiptCountAggregateOutputType | null;
    _avg: SalaryReceiptAvgAggregateOutputType | null;
    _sum: SalaryReceiptSumAggregateOutputType | null;
    _min: SalaryReceiptMinAggregateOutputType | null;
    _max: SalaryReceiptMaxAggregateOutputType | null;
};
export type SalaryReceiptAvgAggregateOutputType = {
    amountMinor: number | null;
};
export type SalaryReceiptSumAggregateOutputType = {
    amountMinor: bigint | null;
};
export type SalaryReceiptMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    collectionAccountId: string | null;
    paymentId: string | null;
    providerEventId: string | null;
    amountMinor: bigint | null;
    currency: string | null;
    confirmedAt: Date | null;
    createdAt: Date | null;
};
export type SalaryReceiptMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    collectionAccountId: string | null;
    paymentId: string | null;
    providerEventId: string | null;
    amountMinor: bigint | null;
    currency: string | null;
    confirmedAt: Date | null;
    createdAt: Date | null;
};
export type SalaryReceiptCountAggregateOutputType = {
    id: number;
    userId: number;
    collectionAccountId: number;
    paymentId: number;
    providerEventId: number;
    amountMinor: number;
    currency: number;
    confirmedAt: number;
    createdAt: number;
    _all: number;
};
export type SalaryReceiptAvgAggregateInputType = {
    amountMinor?: true;
};
export type SalaryReceiptSumAggregateInputType = {
    amountMinor?: true;
};
export type SalaryReceiptMinAggregateInputType = {
    id?: true;
    userId?: true;
    collectionAccountId?: true;
    paymentId?: true;
    providerEventId?: true;
    amountMinor?: true;
    currency?: true;
    confirmedAt?: true;
    createdAt?: true;
};
export type SalaryReceiptMaxAggregateInputType = {
    id?: true;
    userId?: true;
    collectionAccountId?: true;
    paymentId?: true;
    providerEventId?: true;
    amountMinor?: true;
    currency?: true;
    confirmedAt?: true;
    createdAt?: true;
};
export type SalaryReceiptCountAggregateInputType = {
    id?: true;
    userId?: true;
    collectionAccountId?: true;
    paymentId?: true;
    providerEventId?: true;
    amountMinor?: true;
    currency?: true;
    confirmedAt?: true;
    createdAt?: true;
    _all?: true;
};
export type SalaryReceiptAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryReceiptWhereInput;
    orderBy?: Prisma.SalaryReceiptOrderByWithRelationInput | Prisma.SalaryReceiptOrderByWithRelationInput[];
    cursor?: Prisma.SalaryReceiptWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SalaryReceiptCountAggregateInputType;
    _avg?: SalaryReceiptAvgAggregateInputType;
    _sum?: SalaryReceiptSumAggregateInputType;
    _min?: SalaryReceiptMinAggregateInputType;
    _max?: SalaryReceiptMaxAggregateInputType;
};
export type GetSalaryReceiptAggregateType<T extends SalaryReceiptAggregateArgs> = {
    [P in keyof T & keyof AggregateSalaryReceipt]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSalaryReceipt[P]> : Prisma.GetScalarType<T[P], AggregateSalaryReceipt[P]>;
};
export type SalaryReceiptGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryReceiptWhereInput;
    orderBy?: Prisma.SalaryReceiptOrderByWithAggregationInput | Prisma.SalaryReceiptOrderByWithAggregationInput[];
    by: Prisma.SalaryReceiptScalarFieldEnum[] | Prisma.SalaryReceiptScalarFieldEnum;
    having?: Prisma.SalaryReceiptScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SalaryReceiptCountAggregateInputType | true;
    _avg?: SalaryReceiptAvgAggregateInputType;
    _sum?: SalaryReceiptSumAggregateInputType;
    _min?: SalaryReceiptMinAggregateInputType;
    _max?: SalaryReceiptMaxAggregateInputType;
};
export type SalaryReceiptGroupByOutputType = {
    id: string;
    userId: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint;
    currency: string;
    confirmedAt: Date;
    createdAt: Date;
    _count: SalaryReceiptCountAggregateOutputType | null;
    _avg: SalaryReceiptAvgAggregateOutputType | null;
    _sum: SalaryReceiptSumAggregateOutputType | null;
    _min: SalaryReceiptMinAggregateOutputType | null;
    _max: SalaryReceiptMaxAggregateOutputType | null;
};
export type GetSalaryReceiptGroupByPayload<T extends SalaryReceiptGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SalaryReceiptGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SalaryReceiptGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SalaryReceiptGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SalaryReceiptGroupByOutputType[P]>;
}>>;
export type SalaryReceiptWhereInput = {
    AND?: Prisma.SalaryReceiptWhereInput | Prisma.SalaryReceiptWhereInput[];
    OR?: Prisma.SalaryReceiptWhereInput[];
    NOT?: Prisma.SalaryReceiptWhereInput | Prisma.SalaryReceiptWhereInput[];
    id?: Prisma.StringFilter<"SalaryReceipt"> | string;
    userId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    collectionAccountId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    paymentId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    providerEventId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    amountMinor?: Prisma.BigIntFilter<"SalaryReceipt"> | bigint | number;
    currency?: Prisma.StringFilter<"SalaryReceipt"> | string;
    confirmedAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    collectionAccount?: Prisma.XOR<Prisma.CollectionAccountScalarRelationFilter, Prisma.CollectionAccountWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
};
export type SalaryReceiptOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    collectionAccountId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    amountMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    confirmedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    collectionAccount?: Prisma.CollectionAccountOrderByWithRelationInput;
    payment?: Prisma.PaymentOrderByWithRelationInput;
    splitExecution?: Prisma.SplitExecutionOrderByWithRelationInput;
};
export type SalaryReceiptWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    paymentId?: string;
    collectionAccountId_providerEventId?: Prisma.SalaryReceiptCollectionAccountIdProviderEventIdCompoundUniqueInput;
    AND?: Prisma.SalaryReceiptWhereInput | Prisma.SalaryReceiptWhereInput[];
    OR?: Prisma.SalaryReceiptWhereInput[];
    NOT?: Prisma.SalaryReceiptWhereInput | Prisma.SalaryReceiptWhereInput[];
    userId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    collectionAccountId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    providerEventId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    amountMinor?: Prisma.BigIntFilter<"SalaryReceipt"> | bigint | number;
    currency?: Prisma.StringFilter<"SalaryReceipt"> | string;
    confirmedAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    collectionAccount?: Prisma.XOR<Prisma.CollectionAccountScalarRelationFilter, Prisma.CollectionAccountWhereInput>;
    payment?: Prisma.XOR<Prisma.PaymentScalarRelationFilter, Prisma.PaymentWhereInput>;
    splitExecution?: Prisma.XOR<Prisma.SplitExecutionNullableScalarRelationFilter, Prisma.SplitExecutionWhereInput> | null;
}, "id" | "paymentId" | "collectionAccountId_providerEventId">;
export type SalaryReceiptOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    collectionAccountId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    amountMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    confirmedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.SalaryReceiptCountOrderByAggregateInput;
    _avg?: Prisma.SalaryReceiptAvgOrderByAggregateInput;
    _max?: Prisma.SalaryReceiptMaxOrderByAggregateInput;
    _min?: Prisma.SalaryReceiptMinOrderByAggregateInput;
    _sum?: Prisma.SalaryReceiptSumOrderByAggregateInput;
};
export type SalaryReceiptScalarWhereWithAggregatesInput = {
    AND?: Prisma.SalaryReceiptScalarWhereWithAggregatesInput | Prisma.SalaryReceiptScalarWhereWithAggregatesInput[];
    OR?: Prisma.SalaryReceiptScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SalaryReceiptScalarWhereWithAggregatesInput | Prisma.SalaryReceiptScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    collectionAccountId?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    paymentId?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    providerEventId?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    amountMinor?: Prisma.BigIntWithAggregatesFilter<"SalaryReceipt"> | bigint | number;
    currency?: Prisma.StringWithAggregatesFilter<"SalaryReceipt"> | string;
    confirmedAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryReceipt"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryReceipt"> | Date | string;
};
export type SalaryReceiptCreateInput = {
    id?: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSalaryReceiptsInput;
    collectionAccount: Prisma.CollectionAccountCreateNestedOneWithoutSalaryReceiptsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutSalaryReceiptInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUncheckedCreateInput = {
    id?: string;
    userId: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutSalaryReceiptNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptCreateManyInput = {
    id?: string;
    userId: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
};
export type SalaryReceiptUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryReceiptUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryReceiptListRelationFilter = {
    every?: Prisma.SalaryReceiptWhereInput;
    some?: Prisma.SalaryReceiptWhereInput;
    none?: Prisma.SalaryReceiptWhereInput;
};
export type SalaryReceiptOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SalaryReceiptNullableScalarRelationFilter = {
    is?: Prisma.SalaryReceiptWhereInput | null;
    isNot?: Prisma.SalaryReceiptWhereInput | null;
};
export type SalaryReceiptCollectionAccountIdProviderEventIdCompoundUniqueInput = {
    collectionAccountId: string;
    providerEventId: string;
};
export type SalaryReceiptCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    collectionAccountId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    amountMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    confirmedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SalaryReceiptAvgOrderByAggregateInput = {
    amountMinor?: Prisma.SortOrder;
};
export type SalaryReceiptMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    collectionAccountId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    amountMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    confirmedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SalaryReceiptMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    collectionAccountId?: Prisma.SortOrder;
    paymentId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    amountMinor?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    confirmedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SalaryReceiptSumOrderByAggregateInput = {
    amountMinor?: Prisma.SortOrder;
};
export type SalaryReceiptScalarRelationFilter = {
    is?: Prisma.SalaryReceiptWhereInput;
    isNot?: Prisma.SalaryReceiptWhereInput;
};
export type SalaryReceiptCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput> | Prisma.SalaryReceiptCreateWithoutUserInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutUserInput | Prisma.SalaryReceiptCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SalaryReceiptCreateManyUserInputEnvelope;
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
};
export type SalaryReceiptUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput> | Prisma.SalaryReceiptCreateWithoutUserInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutUserInput | Prisma.SalaryReceiptCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SalaryReceiptCreateManyUserInputEnvelope;
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
};
export type SalaryReceiptUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput> | Prisma.SalaryReceiptCreateWithoutUserInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutUserInput | Prisma.SalaryReceiptCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutUserInput | Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SalaryReceiptCreateManyUserInputEnvelope;
    set?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    disconnect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    delete?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    update?: Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutUserInput | Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SalaryReceiptUpdateManyWithWhereWithoutUserInput | Prisma.SalaryReceiptUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
};
export type SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput> | Prisma.SalaryReceiptCreateWithoutUserInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutUserInput | Prisma.SalaryReceiptCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutUserInput | Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SalaryReceiptCreateManyUserInputEnvelope;
    set?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    disconnect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    delete?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    update?: Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutUserInput | Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SalaryReceiptUpdateManyWithWhereWithoutUserInput | Prisma.SalaryReceiptUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
};
export type SalaryReceiptCreateNestedManyWithoutCollectionAccountInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput> | Prisma.SalaryReceiptCreateWithoutCollectionAccountInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput | Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput[];
    createMany?: Prisma.SalaryReceiptCreateManyCollectionAccountInputEnvelope;
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
};
export type SalaryReceiptUncheckedCreateNestedManyWithoutCollectionAccountInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput> | Prisma.SalaryReceiptCreateWithoutCollectionAccountInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput | Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput[];
    createMany?: Prisma.SalaryReceiptCreateManyCollectionAccountInputEnvelope;
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
};
export type SalaryReceiptUpdateManyWithoutCollectionAccountNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput> | Prisma.SalaryReceiptCreateWithoutCollectionAccountInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput | Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput[];
    upsert?: Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutCollectionAccountInput | Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutCollectionAccountInput[];
    createMany?: Prisma.SalaryReceiptCreateManyCollectionAccountInputEnvelope;
    set?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    disconnect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    delete?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    update?: Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutCollectionAccountInput | Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutCollectionAccountInput[];
    updateMany?: Prisma.SalaryReceiptUpdateManyWithWhereWithoutCollectionAccountInput | Prisma.SalaryReceiptUpdateManyWithWhereWithoutCollectionAccountInput[];
    deleteMany?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
};
export type SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput> | Prisma.SalaryReceiptCreateWithoutCollectionAccountInput[] | Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput[];
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput | Prisma.SalaryReceiptCreateOrConnectWithoutCollectionAccountInput[];
    upsert?: Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutCollectionAccountInput | Prisma.SalaryReceiptUpsertWithWhereUniqueWithoutCollectionAccountInput[];
    createMany?: Prisma.SalaryReceiptCreateManyCollectionAccountInputEnvelope;
    set?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    disconnect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    delete?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    connect?: Prisma.SalaryReceiptWhereUniqueInput | Prisma.SalaryReceiptWhereUniqueInput[];
    update?: Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutCollectionAccountInput | Prisma.SalaryReceiptUpdateWithWhereUniqueWithoutCollectionAccountInput[];
    updateMany?: Prisma.SalaryReceiptUpdateManyWithWhereWithoutCollectionAccountInput | Prisma.SalaryReceiptUpdateManyWithWhereWithoutCollectionAccountInput[];
    deleteMany?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
};
export type SalaryReceiptCreateNestedOneWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutPaymentInput;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptUncheckedCreateNestedOneWithoutPaymentInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutPaymentInput;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptUpdateOneWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutPaymentInput;
    upsert?: Prisma.SalaryReceiptUpsertWithoutPaymentInput;
    disconnect?: Prisma.SalaryReceiptWhereInput | boolean;
    delete?: Prisma.SalaryReceiptWhereInput | boolean;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryReceiptUpdateToOneWithWhereWithoutPaymentInput, Prisma.SalaryReceiptUpdateWithoutPaymentInput>, Prisma.SalaryReceiptUncheckedUpdateWithoutPaymentInput>;
};
export type SalaryReceiptUncheckedUpdateOneWithoutPaymentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutPaymentInput;
    upsert?: Prisma.SalaryReceiptUpsertWithoutPaymentInput;
    disconnect?: Prisma.SalaryReceiptWhereInput | boolean;
    delete?: Prisma.SalaryReceiptWhereInput | boolean;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryReceiptUpdateToOneWithWhereWithoutPaymentInput, Prisma.SalaryReceiptUpdateWithoutPaymentInput>, Prisma.SalaryReceiptUncheckedUpdateWithoutPaymentInput>;
};
export type SalaryReceiptCreateNestedOneWithoutSplitExecutionInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedCreateWithoutSplitExecutionInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutSplitExecutionInput;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptUpdateOneRequiredWithoutSplitExecutionNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedCreateWithoutSplitExecutionInput>;
    connectOrCreate?: Prisma.SalaryReceiptCreateOrConnectWithoutSplitExecutionInput;
    upsert?: Prisma.SalaryReceiptUpsertWithoutSplitExecutionInput;
    connect?: Prisma.SalaryReceiptWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryReceiptUpdateToOneWithWhereWithoutSplitExecutionInput, Prisma.SalaryReceiptUpdateWithoutSplitExecutionInput>, Prisma.SalaryReceiptUncheckedUpdateWithoutSplitExecutionInput>;
};
export type SalaryReceiptCreateWithoutUserInput = {
    id?: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    collectionAccount: Prisma.CollectionAccountCreateNestedOneWithoutSalaryReceiptsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutSalaryReceiptInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUncheckedCreateWithoutUserInput = {
    id?: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptCreateOrConnectWithoutUserInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput>;
};
export type SalaryReceiptCreateManyUserInputEnvelope = {
    data: Prisma.SalaryReceiptCreateManyUserInput | Prisma.SalaryReceiptCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SalaryReceiptUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    update: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutUserInput, Prisma.SalaryReceiptUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutUserInput, Prisma.SalaryReceiptUncheckedCreateWithoutUserInput>;
};
export type SalaryReceiptUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutUserInput, Prisma.SalaryReceiptUncheckedUpdateWithoutUserInput>;
};
export type SalaryReceiptUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SalaryReceiptScalarWhereInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateManyMutationInput, Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserInput>;
};
export type SalaryReceiptScalarWhereInput = {
    AND?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
    OR?: Prisma.SalaryReceiptScalarWhereInput[];
    NOT?: Prisma.SalaryReceiptScalarWhereInput | Prisma.SalaryReceiptScalarWhereInput[];
    id?: Prisma.StringFilter<"SalaryReceipt"> | string;
    userId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    collectionAccountId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    paymentId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    providerEventId?: Prisma.StringFilter<"SalaryReceipt"> | string;
    amountMinor?: Prisma.BigIntFilter<"SalaryReceipt"> | bigint | number;
    currency?: Prisma.StringFilter<"SalaryReceipt"> | string;
    confirmedAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"SalaryReceipt"> | Date | string;
};
export type SalaryReceiptCreateWithoutCollectionAccountInput = {
    id?: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSalaryReceiptsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutSalaryReceiptInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUncheckedCreateWithoutCollectionAccountInput = {
    id?: string;
    userId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptCreateOrConnectWithoutCollectionAccountInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput>;
};
export type SalaryReceiptCreateManyCollectionAccountInputEnvelope = {
    data: Prisma.SalaryReceiptCreateManyCollectionAccountInput | Prisma.SalaryReceiptCreateManyCollectionAccountInput[];
    skipDuplicates?: boolean;
};
export type SalaryReceiptUpsertWithWhereUniqueWithoutCollectionAccountInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    update: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedUpdateWithoutCollectionAccountInput>;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedCreateWithoutCollectionAccountInput>;
};
export type SalaryReceiptUpdateWithWhereUniqueWithoutCollectionAccountInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutCollectionAccountInput, Prisma.SalaryReceiptUncheckedUpdateWithoutCollectionAccountInput>;
};
export type SalaryReceiptUpdateManyWithWhereWithoutCollectionAccountInput = {
    where: Prisma.SalaryReceiptScalarWhereInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateManyMutationInput, Prisma.SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountInput>;
};
export type SalaryReceiptCreateWithoutPaymentInput = {
    id?: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSalaryReceiptsInput;
    collectionAccount: Prisma.CollectionAccountCreateNestedOneWithoutSalaryReceiptsInput;
    splitExecution?: Prisma.SplitExecutionCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUncheckedCreateWithoutPaymentInput = {
    id?: string;
    userId: string;
    collectionAccountId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptCreateOrConnectWithoutPaymentInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
};
export type SalaryReceiptUpsertWithoutPaymentInput = {
    update: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedUpdateWithoutPaymentInput>;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedCreateWithoutPaymentInput>;
    where?: Prisma.SalaryReceiptWhereInput;
};
export type SalaryReceiptUpdateToOneWithWhereWithoutPaymentInput = {
    where?: Prisma.SalaryReceiptWhereInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutPaymentInput, Prisma.SalaryReceiptUncheckedUpdateWithoutPaymentInput>;
};
export type SalaryReceiptUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateWithoutPaymentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptCreateWithoutSplitExecutionInput = {
    id?: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutSalaryReceiptsInput;
    collectionAccount: Prisma.CollectionAccountCreateNestedOneWithoutSalaryReceiptsInput;
    payment: Prisma.PaymentCreateNestedOneWithoutSalaryReceiptInput;
};
export type SalaryReceiptUncheckedCreateWithoutSplitExecutionInput = {
    id?: string;
    userId: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
};
export type SalaryReceiptCreateOrConnectWithoutSplitExecutionInput = {
    where: Prisma.SalaryReceiptWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedCreateWithoutSplitExecutionInput>;
};
export type SalaryReceiptUpsertWithoutSplitExecutionInput = {
    update: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedUpdateWithoutSplitExecutionInput>;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedCreateWithoutSplitExecutionInput>;
    where?: Prisma.SalaryReceiptWhereInput;
};
export type SalaryReceiptUpdateToOneWithWhereWithoutSplitExecutionInput = {
    where?: Prisma.SalaryReceiptWhereInput;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateWithoutSplitExecutionInput, Prisma.SalaryReceiptUncheckedUpdateWithoutSplitExecutionInput>;
};
export type SalaryReceiptUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateWithoutSplitExecutionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryReceiptCreateManyUserInput = {
    id?: string;
    collectionAccountId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
};
export type SalaryReceiptUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collectionAccount?: Prisma.CollectionAccountUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutSalaryReceiptNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    collectionAccountId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryReceiptCreateManyCollectionAccountInput = {
    id?: string;
    userId: string;
    paymentId: string;
    providerEventId: string;
    amountMinor: bigint | number;
    currency: string;
    confirmedAt: Date | string;
    createdAt?: Date | string;
};
export type SalaryReceiptUpdateWithoutCollectionAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutSalaryReceiptsNestedInput;
    payment?: Prisma.PaymentUpdateOneRequiredWithoutSalaryReceiptNestedInput;
    splitExecution?: Prisma.SplitExecutionUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateWithoutCollectionAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    splitExecution?: Prisma.SplitExecutionUncheckedUpdateOneWithoutSalaryReceiptNestedInput;
};
export type SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    paymentId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    amountMinor?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    confirmedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryReceiptSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    collectionAccountId?: boolean;
    paymentId?: boolean;
    providerEventId?: boolean;
    amountMinor?: boolean;
    currency?: boolean;
    confirmedAt?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.SalaryReceipt$splitExecutionArgs<ExtArgs>;
}, ExtArgs["result"]["salaryReceipt"]>;
export type SalaryReceiptSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    collectionAccountId?: boolean;
    paymentId?: boolean;
    providerEventId?: boolean;
    amountMinor?: boolean;
    currency?: boolean;
    confirmedAt?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["salaryReceipt"]>;
export type SalaryReceiptSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    collectionAccountId?: boolean;
    paymentId?: boolean;
    providerEventId?: boolean;
    amountMinor?: boolean;
    currency?: boolean;
    confirmedAt?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["salaryReceipt"]>;
export type SalaryReceiptSelectScalar = {
    id?: boolean;
    userId?: boolean;
    collectionAccountId?: boolean;
    paymentId?: boolean;
    providerEventId?: boolean;
    amountMinor?: boolean;
    currency?: boolean;
    confirmedAt?: boolean;
    createdAt?: boolean;
};
export type SalaryReceiptOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "collectionAccountId" | "paymentId" | "providerEventId" | "amountMinor" | "currency" | "confirmedAt" | "createdAt", ExtArgs["result"]["salaryReceipt"]>;
export type SalaryReceiptInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
    splitExecution?: boolean | Prisma.SalaryReceipt$splitExecutionArgs<ExtArgs>;
};
export type SalaryReceiptIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
};
export type SalaryReceiptIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.CollectionAccountDefaultArgs<ExtArgs>;
    payment?: boolean | Prisma.PaymentDefaultArgs<ExtArgs>;
};
export type $SalaryReceiptPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SalaryReceipt";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        collectionAccount: Prisma.$CollectionAccountPayload<ExtArgs>;
        payment: Prisma.$PaymentPayload<ExtArgs>;
        splitExecution: Prisma.$SplitExecutionPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        collectionAccountId: string;
        paymentId: string;
        providerEventId: string;
        amountMinor: bigint;
        currency: string;
        confirmedAt: Date;
        createdAt: Date;
    }, ExtArgs["result"]["salaryReceipt"]>;
    composites: {};
};
export type SalaryReceiptGetPayload<S extends boolean | null | undefined | SalaryReceiptDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload, S>;
export type SalaryReceiptCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SalaryReceiptFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SalaryReceiptCountAggregateInputType | true;
};
export interface SalaryReceiptDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SalaryReceipt'];
        meta: {
            name: 'SalaryReceipt';
        };
    };
    findUnique<T extends SalaryReceiptFindUniqueArgs>(args: Prisma.SelectSubset<T, SalaryReceiptFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SalaryReceiptFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SalaryReceiptFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SalaryReceiptFindFirstArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptFindFirstArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SalaryReceiptFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SalaryReceiptFindManyArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SalaryReceiptCreateArgs>(args: Prisma.SelectSubset<T, SalaryReceiptCreateArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SalaryReceiptCreateManyArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SalaryReceiptCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SalaryReceiptDeleteArgs>(args: Prisma.SelectSubset<T, SalaryReceiptDeleteArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SalaryReceiptUpdateArgs>(args: Prisma.SelectSubset<T, SalaryReceiptUpdateArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SalaryReceiptDeleteManyArgs>(args?: Prisma.SelectSubset<T, SalaryReceiptDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SalaryReceiptUpdateManyArgs>(args: Prisma.SelectSubset<T, SalaryReceiptUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SalaryReceiptUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SalaryReceiptUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SalaryReceiptUpsertArgs>(args: Prisma.SelectSubset<T, SalaryReceiptUpsertArgs<ExtArgs>>): Prisma.Prisma__SalaryReceiptClient<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SalaryReceiptCountArgs>(args?: Prisma.Subset<T, SalaryReceiptCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SalaryReceiptCountAggregateOutputType> : number>;
    aggregate<T extends SalaryReceiptAggregateArgs>(args: Prisma.Subset<T, SalaryReceiptAggregateArgs>): Prisma.PrismaPromise<GetSalaryReceiptAggregateType<T>>;
    groupBy<T extends SalaryReceiptGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SalaryReceiptGroupByArgs['orderBy'];
    } : {
        orderBy?: SalaryReceiptGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SalaryReceiptGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalaryReceiptGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SalaryReceiptFieldRefs;
}
export interface Prisma__SalaryReceiptClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    collectionAccount<T extends Prisma.CollectionAccountDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CollectionAccountDefaultArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    payment<T extends Prisma.PaymentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PaymentDefaultArgs<ExtArgs>>): Prisma.Prisma__PaymentClient<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    splitExecution<T extends Prisma.SalaryReceipt$splitExecutionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryReceipt$splitExecutionArgs<ExtArgs>>): Prisma.Prisma__SplitExecutionClient<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SalaryReceiptFieldRefs {
    readonly id: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly userId: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly collectionAccountId: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly paymentId: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly providerEventId: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly amountMinor: Prisma.FieldRef<"SalaryReceipt", 'BigInt'>;
    readonly currency: Prisma.FieldRef<"SalaryReceipt", 'String'>;
    readonly confirmedAt: Prisma.FieldRef<"SalaryReceipt", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"SalaryReceipt", 'DateTime'>;
}
export type SalaryReceiptFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where?: Prisma.SalaryReceiptWhereInput;
    orderBy?: Prisma.SalaryReceiptOrderByWithRelationInput | Prisma.SalaryReceiptOrderByWithRelationInput[];
    cursor?: Prisma.SalaryReceiptWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryReceiptScalarFieldEnum | Prisma.SalaryReceiptScalarFieldEnum[];
};
export type SalaryReceiptFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where?: Prisma.SalaryReceiptWhereInput;
    orderBy?: Prisma.SalaryReceiptOrderByWithRelationInput | Prisma.SalaryReceiptOrderByWithRelationInput[];
    cursor?: Prisma.SalaryReceiptWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryReceiptScalarFieldEnum | Prisma.SalaryReceiptScalarFieldEnum[];
};
export type SalaryReceiptFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where?: Prisma.SalaryReceiptWhereInput;
    orderBy?: Prisma.SalaryReceiptOrderByWithRelationInput | Prisma.SalaryReceiptOrderByWithRelationInput[];
    cursor?: Prisma.SalaryReceiptWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryReceiptScalarFieldEnum | Prisma.SalaryReceiptScalarFieldEnum[];
};
export type SalaryReceiptCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryReceiptCreateInput, Prisma.SalaryReceiptUncheckedCreateInput>;
};
export type SalaryReceiptCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SalaryReceiptCreateManyInput | Prisma.SalaryReceiptCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SalaryReceiptCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    data: Prisma.SalaryReceiptCreateManyInput | Prisma.SalaryReceiptCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SalaryReceiptIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SalaryReceiptUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateInput, Prisma.SalaryReceiptUncheckedUpdateInput>;
    where: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateManyMutationInput, Prisma.SalaryReceiptUncheckedUpdateManyInput>;
    where?: Prisma.SalaryReceiptWhereInput;
    limit?: number;
};
export type SalaryReceiptUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryReceiptUpdateManyMutationInput, Prisma.SalaryReceiptUncheckedUpdateManyInput>;
    where?: Prisma.SalaryReceiptWhereInput;
    limit?: number;
    include?: Prisma.SalaryReceiptIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SalaryReceiptUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where: Prisma.SalaryReceiptWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryReceiptCreateInput, Prisma.SalaryReceiptUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SalaryReceiptUpdateInput, Prisma.SalaryReceiptUncheckedUpdateInput>;
};
export type SalaryReceiptDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
    where: Prisma.SalaryReceiptWhereUniqueInput;
};
export type SalaryReceiptDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryReceiptWhereInput;
    limit?: number;
};
export type SalaryReceipt$splitExecutionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SplitExecutionSelect<ExtArgs> | null;
    omit?: Prisma.SplitExecutionOmit<ExtArgs> | null;
    include?: Prisma.SplitExecutionInclude<ExtArgs> | null;
    where?: Prisma.SplitExecutionWhereInput;
};
export type SalaryReceiptDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryReceiptSelect<ExtArgs> | null;
    omit?: Prisma.SalaryReceiptOmit<ExtArgs> | null;
    include?: Prisma.SalaryReceiptInclude<ExtArgs> | null;
};
