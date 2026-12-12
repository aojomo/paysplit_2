import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LedgerAccountModel = runtime.Types.Result.DefaultSelection<Prisma.$LedgerAccountPayload>;
export type AggregateLedgerAccount = {
    _count: LedgerAccountCountAggregateOutputType | null;
    _min: LedgerAccountMinAggregateOutputType | null;
    _max: LedgerAccountMaxAggregateOutputType | null;
};
export type LedgerAccountMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    type: $Enums.LedgerAccountType | null;
    currency: string | null;
    createdAt: Date | null;
};
export type LedgerAccountMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    name: string | null;
    type: $Enums.LedgerAccountType | null;
    currency: string | null;
    createdAt: Date | null;
};
export type LedgerAccountCountAggregateOutputType = {
    id: number;
    userId: number;
    name: number;
    type: number;
    currency: number;
    createdAt: number;
    _all: number;
};
export type LedgerAccountMinAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    type?: true;
    currency?: true;
    createdAt?: true;
};
export type LedgerAccountMaxAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    type?: true;
    currency?: true;
    createdAt?: true;
};
export type LedgerAccountCountAggregateInputType = {
    id?: true;
    userId?: true;
    name?: true;
    type?: true;
    currency?: true;
    createdAt?: true;
    _all?: true;
};
export type LedgerAccountAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerAccountWhereInput;
    orderBy?: Prisma.LedgerAccountOrderByWithRelationInput | Prisma.LedgerAccountOrderByWithRelationInput[];
    cursor?: Prisma.LedgerAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LedgerAccountCountAggregateInputType;
    _min?: LedgerAccountMinAggregateInputType;
    _max?: LedgerAccountMaxAggregateInputType;
};
export type GetLedgerAccountAggregateType<T extends LedgerAccountAggregateArgs> = {
    [P in keyof T & keyof AggregateLedgerAccount]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLedgerAccount[P]> : Prisma.GetScalarType<T[P], AggregateLedgerAccount[P]>;
};
export type LedgerAccountGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerAccountWhereInput;
    orderBy?: Prisma.LedgerAccountOrderByWithAggregationInput | Prisma.LedgerAccountOrderByWithAggregationInput[];
    by: Prisma.LedgerAccountScalarFieldEnum[] | Prisma.LedgerAccountScalarFieldEnum;
    having?: Prisma.LedgerAccountScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LedgerAccountCountAggregateInputType | true;
    _min?: LedgerAccountMinAggregateInputType;
    _max?: LedgerAccountMaxAggregateInputType;
};
export type LedgerAccountGroupByOutputType = {
    id: string;
    userId: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt: Date;
    _count: LedgerAccountCountAggregateOutputType | null;
    _min: LedgerAccountMinAggregateOutputType | null;
    _max: LedgerAccountMaxAggregateOutputType | null;
};
export type GetLedgerAccountGroupByPayload<T extends LedgerAccountGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LedgerAccountGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LedgerAccountGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LedgerAccountGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LedgerAccountGroupByOutputType[P]>;
}>>;
export type LedgerAccountWhereInput = {
    AND?: Prisma.LedgerAccountWhereInput | Prisma.LedgerAccountWhereInput[];
    OR?: Prisma.LedgerAccountWhereInput[];
    NOT?: Prisma.LedgerAccountWhereInput | Prisma.LedgerAccountWhereInput[];
    id?: Prisma.StringFilter<"LedgerAccount"> | string;
    userId?: Prisma.StringNullableFilter<"LedgerAccount"> | string | null;
    name?: Prisma.StringFilter<"LedgerAccount"> | string;
    type?: Prisma.EnumLedgerAccountTypeFilter<"LedgerAccount"> | $Enums.LedgerAccountType;
    currency?: Prisma.StringFilter<"LedgerAccount"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerAccount"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    collection?: Prisma.XOR<Prisma.CollectionAccountNullableScalarRelationFilter, Prisma.CollectionAccountWhereInput> | null;
    wallet?: Prisma.XOR<Prisma.WalletNullableScalarRelationFilter, Prisma.WalletWhereInput> | null;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryNullableScalarRelationFilter, Prisma.BeneficiaryWhereInput> | null;
    entries?: Prisma.LedgerEntryListRelationFilter;
};
export type LedgerAccountOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    collection?: Prisma.CollectionAccountOrderByWithRelationInput;
    wallet?: Prisma.WalletOrderByWithRelationInput;
    beneficiary?: Prisma.BeneficiaryOrderByWithRelationInput;
    entries?: Prisma.LedgerEntryOrderByRelationAggregateInput;
};
export type LedgerAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.LedgerAccountWhereInput | Prisma.LedgerAccountWhereInput[];
    OR?: Prisma.LedgerAccountWhereInput[];
    NOT?: Prisma.LedgerAccountWhereInput | Prisma.LedgerAccountWhereInput[];
    userId?: Prisma.StringNullableFilter<"LedgerAccount"> | string | null;
    name?: Prisma.StringFilter<"LedgerAccount"> | string;
    type?: Prisma.EnumLedgerAccountTypeFilter<"LedgerAccount"> | $Enums.LedgerAccountType;
    currency?: Prisma.StringFilter<"LedgerAccount"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerAccount"> | Date | string;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    collection?: Prisma.XOR<Prisma.CollectionAccountNullableScalarRelationFilter, Prisma.CollectionAccountWhereInput> | null;
    wallet?: Prisma.XOR<Prisma.WalletNullableScalarRelationFilter, Prisma.WalletWhereInput> | null;
    beneficiary?: Prisma.XOR<Prisma.BeneficiaryNullableScalarRelationFilter, Prisma.BeneficiaryWhereInput> | null;
    entries?: Prisma.LedgerEntryListRelationFilter;
}, "id">;
export type LedgerAccountOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.LedgerAccountCountOrderByAggregateInput;
    _max?: Prisma.LedgerAccountMaxOrderByAggregateInput;
    _min?: Prisma.LedgerAccountMinOrderByAggregateInput;
};
export type LedgerAccountScalarWhereWithAggregatesInput = {
    AND?: Prisma.LedgerAccountScalarWhereWithAggregatesInput | Prisma.LedgerAccountScalarWhereWithAggregatesInput[];
    OR?: Prisma.LedgerAccountScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LedgerAccountScalarWhereWithAggregatesInput | Prisma.LedgerAccountScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"LedgerAccount"> | string;
    userId?: Prisma.StringNullableWithAggregatesFilter<"LedgerAccount"> | string | null;
    name?: Prisma.StringWithAggregatesFilter<"LedgerAccount"> | string;
    type?: Prisma.EnumLedgerAccountTypeWithAggregatesFilter<"LedgerAccount"> | $Enums.LedgerAccountType;
    currency?: Prisma.StringWithAggregatesFilter<"LedgerAccount"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LedgerAccount"> | Date | string;
};
export type LedgerAccountCreateInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutLedgerAccountsInput;
    collection?: Prisma.CollectionAccountCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUncheckedCreateInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletUncheckedCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryUncheckedCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutLedgerAccountsNestedInput;
    collection?: Prisma.CollectionAccountUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountCreateManyInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
};
export type LedgerAccountUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LedgerAccountUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LedgerAccountListRelationFilter = {
    every?: Prisma.LedgerAccountWhereInput;
    some?: Prisma.LedgerAccountWhereInput;
    none?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LedgerAccountNullableScalarRelationFilter = {
    is?: Prisma.LedgerAccountWhereInput | null;
    isNot?: Prisma.LedgerAccountWhereInput | null;
};
export type LedgerAccountCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LedgerAccountMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LedgerAccountMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LedgerAccountScalarRelationFilter = {
    is?: Prisma.LedgerAccountWhereInput;
    isNot?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput> | Prisma.LedgerAccountCreateWithoutUserInput[] | Prisma.LedgerAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutUserInput | Prisma.LedgerAccountCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.LedgerAccountCreateManyUserInputEnvelope;
    connect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
};
export type LedgerAccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput> | Prisma.LedgerAccountCreateWithoutUserInput[] | Prisma.LedgerAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutUserInput | Prisma.LedgerAccountCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.LedgerAccountCreateManyUserInputEnvelope;
    connect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
};
export type LedgerAccountUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput> | Prisma.LedgerAccountCreateWithoutUserInput[] | Prisma.LedgerAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutUserInput | Prisma.LedgerAccountCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.LedgerAccountUpsertWithWhereUniqueWithoutUserInput | Prisma.LedgerAccountUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.LedgerAccountCreateManyUserInputEnvelope;
    set?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    disconnect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    delete?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    connect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    update?: Prisma.LedgerAccountUpdateWithWhereUniqueWithoutUserInput | Prisma.LedgerAccountUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.LedgerAccountUpdateManyWithWhereWithoutUserInput | Prisma.LedgerAccountUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.LedgerAccountScalarWhereInput | Prisma.LedgerAccountScalarWhereInput[];
};
export type LedgerAccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput> | Prisma.LedgerAccountCreateWithoutUserInput[] | Prisma.LedgerAccountUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutUserInput | Prisma.LedgerAccountCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.LedgerAccountUpsertWithWhereUniqueWithoutUserInput | Prisma.LedgerAccountUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.LedgerAccountCreateManyUserInputEnvelope;
    set?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    disconnect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    delete?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    connect?: Prisma.LedgerAccountWhereUniqueInput | Prisma.LedgerAccountWhereUniqueInput[];
    update?: Prisma.LedgerAccountUpdateWithWhereUniqueWithoutUserInput | Prisma.LedgerAccountUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.LedgerAccountUpdateManyWithWhereWithoutUserInput | Prisma.LedgerAccountUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.LedgerAccountScalarWhereInput | Prisma.LedgerAccountScalarWhereInput[];
};
export type LedgerAccountCreateNestedOneWithoutCollectionInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutCollectionInput, Prisma.LedgerAccountUncheckedCreateWithoutCollectionInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutCollectionInput;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountUpdateOneWithoutCollectionNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutCollectionInput, Prisma.LedgerAccountUncheckedCreateWithoutCollectionInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutCollectionInput;
    upsert?: Prisma.LedgerAccountUpsertWithoutCollectionInput;
    disconnect?: Prisma.LedgerAccountWhereInput | boolean;
    delete?: Prisma.LedgerAccountWhereInput | boolean;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerAccountUpdateToOneWithWhereWithoutCollectionInput, Prisma.LedgerAccountUpdateWithoutCollectionInput>, Prisma.LedgerAccountUncheckedUpdateWithoutCollectionInput>;
};
export type LedgerAccountCreateNestedOneWithoutWalletInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutWalletInput, Prisma.LedgerAccountUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutWalletInput;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountUpdateOneWithoutWalletNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutWalletInput, Prisma.LedgerAccountUncheckedCreateWithoutWalletInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutWalletInput;
    upsert?: Prisma.LedgerAccountUpsertWithoutWalletInput;
    disconnect?: Prisma.LedgerAccountWhereInput | boolean;
    delete?: Prisma.LedgerAccountWhereInput | boolean;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerAccountUpdateToOneWithWhereWithoutWalletInput, Prisma.LedgerAccountUpdateWithoutWalletInput>, Prisma.LedgerAccountUncheckedUpdateWithoutWalletInput>;
};
export type LedgerAccountCreateNestedOneWithoutBeneficiaryInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutBeneficiaryInput;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountUpdateOneWithoutBeneficiaryNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedCreateWithoutBeneficiaryInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutBeneficiaryInput;
    upsert?: Prisma.LedgerAccountUpsertWithoutBeneficiaryInput;
    disconnect?: Prisma.LedgerAccountWhereInput | boolean;
    delete?: Prisma.LedgerAccountWhereInput | boolean;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerAccountUpdateToOneWithWhereWithoutBeneficiaryInput, Prisma.LedgerAccountUpdateWithoutBeneficiaryInput>, Prisma.LedgerAccountUncheckedUpdateWithoutBeneficiaryInput>;
};
export type EnumLedgerAccountTypeFieldUpdateOperationsInput = {
    set?: $Enums.LedgerAccountType;
};
export type LedgerAccountCreateNestedOneWithoutEntriesInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutEntriesInput, Prisma.LedgerAccountUncheckedCreateWithoutEntriesInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutEntriesInput;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountUpdateOneRequiredWithoutEntriesNestedInput = {
    create?: Prisma.XOR<Prisma.LedgerAccountCreateWithoutEntriesInput, Prisma.LedgerAccountUncheckedCreateWithoutEntriesInput>;
    connectOrCreate?: Prisma.LedgerAccountCreateOrConnectWithoutEntriesInput;
    upsert?: Prisma.LedgerAccountUpsertWithoutEntriesInput;
    connect?: Prisma.LedgerAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LedgerAccountUpdateToOneWithWhereWithoutEntriesInput, Prisma.LedgerAccountUpdateWithoutEntriesInput>, Prisma.LedgerAccountUncheckedUpdateWithoutEntriesInput>;
};
export type LedgerAccountCreateWithoutUserInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUncheckedCreateWithoutUserInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletUncheckedCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryUncheckedCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountCreateOrConnectWithoutUserInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput>;
};
export type LedgerAccountCreateManyUserInputEnvelope = {
    data: Prisma.LedgerAccountCreateManyUserInput | Prisma.LedgerAccountCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type LedgerAccountUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    update: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutUserInput, Prisma.LedgerAccountUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutUserInput, Prisma.LedgerAccountUncheckedCreateWithoutUserInput>;
};
export type LedgerAccountUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutUserInput, Prisma.LedgerAccountUncheckedUpdateWithoutUserInput>;
};
export type LedgerAccountUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.LedgerAccountScalarWhereInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateManyMutationInput, Prisma.LedgerAccountUncheckedUpdateManyWithoutUserInput>;
};
export type LedgerAccountScalarWhereInput = {
    AND?: Prisma.LedgerAccountScalarWhereInput | Prisma.LedgerAccountScalarWhereInput[];
    OR?: Prisma.LedgerAccountScalarWhereInput[];
    NOT?: Prisma.LedgerAccountScalarWhereInput | Prisma.LedgerAccountScalarWhereInput[];
    id?: Prisma.StringFilter<"LedgerAccount"> | string;
    userId?: Prisma.StringNullableFilter<"LedgerAccount"> | string | null;
    name?: Prisma.StringFilter<"LedgerAccount"> | string;
    type?: Prisma.EnumLedgerAccountTypeFilter<"LedgerAccount"> | $Enums.LedgerAccountType;
    currency?: Prisma.StringFilter<"LedgerAccount"> | string;
    createdAt?: Prisma.DateTimeFilter<"LedgerAccount"> | Date | string;
};
export type LedgerAccountCreateWithoutCollectionInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutLedgerAccountsInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUncheckedCreateWithoutCollectionInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    wallet?: Prisma.WalletUncheckedCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryUncheckedCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountCreateOrConnectWithoutCollectionInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutCollectionInput, Prisma.LedgerAccountUncheckedCreateWithoutCollectionInput>;
};
export type LedgerAccountUpsertWithoutCollectionInput = {
    update: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutCollectionInput, Prisma.LedgerAccountUncheckedUpdateWithoutCollectionInput>;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutCollectionInput, Prisma.LedgerAccountUncheckedCreateWithoutCollectionInput>;
    where?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountUpdateToOneWithWhereWithoutCollectionInput = {
    where?: Prisma.LedgerAccountWhereInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutCollectionInput, Prisma.LedgerAccountUncheckedUpdateWithoutCollectionInput>;
};
export type LedgerAccountUpdateWithoutCollectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutLedgerAccountsNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateWithoutCollectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    wallet?: Prisma.WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountCreateWithoutWalletInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutLedgerAccountsInput;
    collection?: Prisma.CollectionAccountCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUncheckedCreateWithoutWalletInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryUncheckedCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountCreateOrConnectWithoutWalletInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutWalletInput, Prisma.LedgerAccountUncheckedCreateWithoutWalletInput>;
};
export type LedgerAccountUpsertWithoutWalletInput = {
    update: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutWalletInput, Prisma.LedgerAccountUncheckedUpdateWithoutWalletInput>;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutWalletInput, Prisma.LedgerAccountUncheckedCreateWithoutWalletInput>;
    where?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountUpdateToOneWithWhereWithoutWalletInput = {
    where?: Prisma.LedgerAccountWhereInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutWalletInput, Prisma.LedgerAccountUncheckedUpdateWithoutWalletInput>;
};
export type LedgerAccountUpdateWithoutWalletInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutLedgerAccountsNestedInput;
    collection?: Prisma.CollectionAccountUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateWithoutWalletInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountCreateWithoutBeneficiaryInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutLedgerAccountsInput;
    collection?: Prisma.CollectionAccountCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountUncheckedCreateWithoutBeneficiaryInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletUncheckedCreateNestedOneWithoutLedgerAccountInput;
    entries?: Prisma.LedgerEntryUncheckedCreateNestedManyWithoutAccountInput;
};
export type LedgerAccountCreateOrConnectWithoutBeneficiaryInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedCreateWithoutBeneficiaryInput>;
};
export type LedgerAccountUpsertWithoutBeneficiaryInput = {
    update: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedUpdateWithoutBeneficiaryInput>;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedCreateWithoutBeneficiaryInput>;
    where?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountUpdateToOneWithWhereWithoutBeneficiaryInput = {
    where?: Prisma.LedgerAccountWhereInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutBeneficiaryInput, Prisma.LedgerAccountUncheckedUpdateWithoutBeneficiaryInput>;
};
export type LedgerAccountUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutLedgerAccountsNestedInput;
    collection?: Prisma.CollectionAccountUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateWithoutBeneficiaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountCreateWithoutEntriesInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutLedgerAccountsInput;
    collection?: Prisma.CollectionAccountCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryCreateNestedOneWithoutLedgerAccountInput;
};
export type LedgerAccountUncheckedCreateWithoutEntriesInput = {
    id?: string;
    userId?: string | null;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
    collection?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput;
    wallet?: Prisma.WalletUncheckedCreateNestedOneWithoutLedgerAccountInput;
    beneficiary?: Prisma.BeneficiaryUncheckedCreateNestedOneWithoutLedgerAccountInput;
};
export type LedgerAccountCreateOrConnectWithoutEntriesInput = {
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutEntriesInput, Prisma.LedgerAccountUncheckedCreateWithoutEntriesInput>;
};
export type LedgerAccountUpsertWithoutEntriesInput = {
    update: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutEntriesInput, Prisma.LedgerAccountUncheckedUpdateWithoutEntriesInput>;
    create: Prisma.XOR<Prisma.LedgerAccountCreateWithoutEntriesInput, Prisma.LedgerAccountUncheckedCreateWithoutEntriesInput>;
    where?: Prisma.LedgerAccountWhereInput;
};
export type LedgerAccountUpdateToOneWithWhereWithoutEntriesInput = {
    where?: Prisma.LedgerAccountWhereInput;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateWithoutEntriesInput, Prisma.LedgerAccountUncheckedUpdateWithoutEntriesInput>;
};
export type LedgerAccountUpdateWithoutEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneWithoutLedgerAccountsNestedInput;
    collection?: Prisma.CollectionAccountUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutLedgerAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateWithoutEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUncheckedUpdateOneWithoutLedgerAccountNestedInput;
};
export type LedgerAccountCreateManyUserInput = {
    id?: string;
    name: string;
    type: $Enums.LedgerAccountType;
    currency: string;
    createdAt?: Date | string;
};
export type LedgerAccountUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    collection?: Prisma.CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    wallet?: Prisma.WalletUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    beneficiary?: Prisma.BeneficiaryUncheckedUpdateOneWithoutLedgerAccountNestedInput;
    entries?: Prisma.LedgerEntryUncheckedUpdateManyWithoutAccountNestedInput;
};
export type LedgerAccountUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumLedgerAccountTypeFieldUpdateOperationsInput | $Enums.LedgerAccountType;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LedgerAccountCountOutputType = {
    entries: number;
};
export type LedgerAccountCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    entries?: boolean | LedgerAccountCountOutputTypeCountEntriesArgs;
};
export type LedgerAccountCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountCountOutputTypeSelect<ExtArgs> | null;
};
export type LedgerAccountCountOutputTypeCountEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerEntryWhereInput;
};
export type LedgerAccountSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    type?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
    collection?: boolean | Prisma.LedgerAccount$collectionArgs<ExtArgs>;
    wallet?: boolean | Prisma.LedgerAccount$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.LedgerAccount$beneficiaryArgs<ExtArgs>;
    entries?: boolean | Prisma.LedgerAccount$entriesArgs<ExtArgs>;
    _count?: boolean | Prisma.LedgerAccountCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerAccount"]>;
export type LedgerAccountSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    type?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerAccount"]>;
export type LedgerAccountSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    type?: boolean;
    currency?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
}, ExtArgs["result"]["ledgerAccount"]>;
export type LedgerAccountSelectScalar = {
    id?: boolean;
    userId?: boolean;
    name?: boolean;
    type?: boolean;
    currency?: boolean;
    createdAt?: boolean;
};
export type LedgerAccountOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "name" | "type" | "currency" | "createdAt", ExtArgs["result"]["ledgerAccount"]>;
export type LedgerAccountInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
    collection?: boolean | Prisma.LedgerAccount$collectionArgs<ExtArgs>;
    wallet?: boolean | Prisma.LedgerAccount$walletArgs<ExtArgs>;
    beneficiary?: boolean | Prisma.LedgerAccount$beneficiaryArgs<ExtArgs>;
    entries?: boolean | Prisma.LedgerAccount$entriesArgs<ExtArgs>;
    _count?: boolean | Prisma.LedgerAccountCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LedgerAccountIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
};
export type LedgerAccountIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.LedgerAccount$userArgs<ExtArgs>;
};
export type $LedgerAccountPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LedgerAccount";
    objects: {
        user: Prisma.$UserPayload<ExtArgs> | null;
        collection: Prisma.$CollectionAccountPayload<ExtArgs> | null;
        wallet: Prisma.$WalletPayload<ExtArgs> | null;
        beneficiary: Prisma.$BeneficiaryPayload<ExtArgs> | null;
        entries: Prisma.$LedgerEntryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string | null;
        name: string;
        type: $Enums.LedgerAccountType;
        currency: string;
        createdAt: Date;
    }, ExtArgs["result"]["ledgerAccount"]>;
    composites: {};
};
export type LedgerAccountGetPayload<S extends boolean | null | undefined | LedgerAccountDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload, S>;
export type LedgerAccountCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LedgerAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LedgerAccountCountAggregateInputType | true;
};
export interface LedgerAccountDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LedgerAccount'];
        meta: {
            name: 'LedgerAccount';
        };
    };
    findUnique<T extends LedgerAccountFindUniqueArgs>(args: Prisma.SelectSubset<T, LedgerAccountFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LedgerAccountFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LedgerAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LedgerAccountFindFirstArgs>(args?: Prisma.SelectSubset<T, LedgerAccountFindFirstArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LedgerAccountFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LedgerAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LedgerAccountFindManyArgs>(args?: Prisma.SelectSubset<T, LedgerAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LedgerAccountCreateArgs>(args: Prisma.SelectSubset<T, LedgerAccountCreateArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LedgerAccountCreateManyArgs>(args?: Prisma.SelectSubset<T, LedgerAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LedgerAccountCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LedgerAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LedgerAccountDeleteArgs>(args: Prisma.SelectSubset<T, LedgerAccountDeleteArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LedgerAccountUpdateArgs>(args: Prisma.SelectSubset<T, LedgerAccountUpdateArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LedgerAccountDeleteManyArgs>(args?: Prisma.SelectSubset<T, LedgerAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LedgerAccountUpdateManyArgs>(args: Prisma.SelectSubset<T, LedgerAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LedgerAccountUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LedgerAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LedgerAccountUpsertArgs>(args: Prisma.SelectSubset<T, LedgerAccountUpsertArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LedgerAccountCountArgs>(args?: Prisma.Subset<T, LedgerAccountCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LedgerAccountCountAggregateOutputType> : number>;
    aggregate<T extends LedgerAccountAggregateArgs>(args: Prisma.Subset<T, LedgerAccountAggregateArgs>): Prisma.PrismaPromise<GetLedgerAccountAggregateType<T>>;
    groupBy<T extends LedgerAccountGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LedgerAccountGroupByArgs['orderBy'];
    } : {
        orderBy?: LedgerAccountGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LedgerAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLedgerAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LedgerAccountFieldRefs;
}
export interface Prisma__LedgerAccountClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.LedgerAccount$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerAccount$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    collection<T extends Prisma.LedgerAccount$collectionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerAccount$collectionArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    wallet<T extends Prisma.LedgerAccount$walletArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerAccount$walletArgs<ExtArgs>>): Prisma.Prisma__WalletClient<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    beneficiary<T extends Prisma.LedgerAccount$beneficiaryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerAccount$beneficiaryArgs<ExtArgs>>): Prisma.Prisma__BeneficiaryClient<runtime.Types.Result.GetResult<Prisma.$BeneficiaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    entries<T extends Prisma.LedgerAccount$entriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LedgerAccount$entriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LedgerAccountFieldRefs {
    readonly id: Prisma.FieldRef<"LedgerAccount", 'String'>;
    readonly userId: Prisma.FieldRef<"LedgerAccount", 'String'>;
    readonly name: Prisma.FieldRef<"LedgerAccount", 'String'>;
    readonly type: Prisma.FieldRef<"LedgerAccount", 'LedgerAccountType'>;
    readonly currency: Prisma.FieldRef<"LedgerAccount", 'String'>;
    readonly createdAt: Prisma.FieldRef<"LedgerAccount", 'DateTime'>;
}
export type LedgerAccountFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where?: Prisma.LedgerAccountWhereInput;
    orderBy?: Prisma.LedgerAccountOrderByWithRelationInput | Prisma.LedgerAccountOrderByWithRelationInput[];
    cursor?: Prisma.LedgerAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerAccountScalarFieldEnum | Prisma.LedgerAccountScalarFieldEnum[];
};
export type LedgerAccountFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where?: Prisma.LedgerAccountWhereInput;
    orderBy?: Prisma.LedgerAccountOrderByWithRelationInput | Prisma.LedgerAccountOrderByWithRelationInput[];
    cursor?: Prisma.LedgerAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerAccountScalarFieldEnum | Prisma.LedgerAccountScalarFieldEnum[];
};
export type LedgerAccountFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where?: Prisma.LedgerAccountWhereInput;
    orderBy?: Prisma.LedgerAccountOrderByWithRelationInput | Prisma.LedgerAccountOrderByWithRelationInput[];
    cursor?: Prisma.LedgerAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LedgerAccountScalarFieldEnum | Prisma.LedgerAccountScalarFieldEnum[];
};
export type LedgerAccountCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerAccountCreateInput, Prisma.LedgerAccountUncheckedCreateInput>;
};
export type LedgerAccountCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LedgerAccountCreateManyInput | Prisma.LedgerAccountCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LedgerAccountCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    data: Prisma.LedgerAccountCreateManyInput | Prisma.LedgerAccountCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LedgerAccountIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LedgerAccountUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateInput, Prisma.LedgerAccountUncheckedUpdateInput>;
    where: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LedgerAccountUpdateManyMutationInput, Prisma.LedgerAccountUncheckedUpdateManyInput>;
    where?: Prisma.LedgerAccountWhereInput;
    limit?: number;
};
export type LedgerAccountUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LedgerAccountUpdateManyMutationInput, Prisma.LedgerAccountUncheckedUpdateManyInput>;
    where?: Prisma.LedgerAccountWhereInput;
    limit?: number;
    include?: Prisma.LedgerAccountIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LedgerAccountUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where: Prisma.LedgerAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.LedgerAccountCreateInput, Prisma.LedgerAccountUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LedgerAccountUpdateInput, Prisma.LedgerAccountUncheckedUpdateInput>;
};
export type LedgerAccountDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where: Prisma.LedgerAccountWhereUniqueInput;
};
export type LedgerAccountDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerAccountWhereInput;
    limit?: number;
};
export type LedgerAccount$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type LedgerAccount$collectionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where?: Prisma.CollectionAccountWhereInput;
};
export type LedgerAccount$walletArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WalletSelect<ExtArgs> | null;
    omit?: Prisma.WalletOmit<ExtArgs> | null;
    include?: Prisma.WalletInclude<ExtArgs> | null;
    where?: Prisma.WalletWhereInput;
};
export type LedgerAccount$beneficiaryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BeneficiarySelect<ExtArgs> | null;
    omit?: Prisma.BeneficiaryOmit<ExtArgs> | null;
    include?: Prisma.BeneficiaryInclude<ExtArgs> | null;
    where?: Prisma.BeneficiaryWhereInput;
};
export type LedgerAccount$entriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LedgerAccountDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
};
