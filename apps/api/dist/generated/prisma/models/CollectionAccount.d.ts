import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CollectionAccountModel = runtime.Types.Result.DefaultSelection<Prisma.$CollectionAccountPayload>;
export type AggregateCollectionAccount = {
    _count: CollectionAccountCountAggregateOutputType | null;
    _min: CollectionAccountMinAggregateOutputType | null;
    _max: CollectionAccountMaxAggregateOutputType | null;
};
export type CollectionAccountMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    provider: string | null;
    providerAccountId: string | null;
    providerCustomerCode: string | null;
    status: $Enums.CollectionAccountStatus | null;
    accountName: string | null;
    accountNumberCiphertext: string | null;
    accountNumberLast4: string | null;
    bankName: string | null;
    currency: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerAccountId: string | null;
};
export type CollectionAccountMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    provider: string | null;
    providerAccountId: string | null;
    providerCustomerCode: string | null;
    status: $Enums.CollectionAccountStatus | null;
    accountName: string | null;
    accountNumberCiphertext: string | null;
    accountNumberLast4: string | null;
    bankName: string | null;
    currency: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    ledgerAccountId: string | null;
};
export type CollectionAccountCountAggregateOutputType = {
    id: number;
    userId: number;
    provider: number;
    providerAccountId: number;
    providerCustomerCode: number;
    status: number;
    accountName: number;
    accountNumberCiphertext: number;
    accountNumberLast4: number;
    bankName: number;
    currency: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    ledgerAccountId: number;
    _all: number;
};
export type CollectionAccountMinAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerAccountId?: true;
    providerCustomerCode?: true;
    status?: true;
    accountName?: true;
    accountNumberCiphertext?: true;
    accountNumberLast4?: true;
    bankName?: true;
    currency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
};
export type CollectionAccountMaxAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerAccountId?: true;
    providerCustomerCode?: true;
    status?: true;
    accountName?: true;
    accountNumberCiphertext?: true;
    accountNumberLast4?: true;
    bankName?: true;
    currency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
};
export type CollectionAccountCountAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerAccountId?: true;
    providerCustomerCode?: true;
    status?: true;
    accountName?: true;
    accountNumberCiphertext?: true;
    accountNumberLast4?: true;
    bankName?: true;
    currency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    ledgerAccountId?: true;
    _all?: true;
};
export type CollectionAccountAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CollectionAccountWhereInput;
    orderBy?: Prisma.CollectionAccountOrderByWithRelationInput | Prisma.CollectionAccountOrderByWithRelationInput[];
    cursor?: Prisma.CollectionAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CollectionAccountCountAggregateInputType;
    _min?: CollectionAccountMinAggregateInputType;
    _max?: CollectionAccountMaxAggregateInputType;
};
export type GetCollectionAccountAggregateType<T extends CollectionAccountAggregateArgs> = {
    [P in keyof T & keyof AggregateCollectionAccount]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCollectionAccount[P]> : Prisma.GetScalarType<T[P], AggregateCollectionAccount[P]>;
};
export type CollectionAccountGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CollectionAccountWhereInput;
    orderBy?: Prisma.CollectionAccountOrderByWithAggregationInput | Prisma.CollectionAccountOrderByWithAggregationInput[];
    by: Prisma.CollectionAccountScalarFieldEnum[] | Prisma.CollectionAccountScalarFieldEnum;
    having?: Prisma.CollectionAccountScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CollectionAccountCountAggregateInputType | true;
    _min?: CollectionAccountMinAggregateInputType;
    _max?: CollectionAccountMaxAggregateInputType;
};
export type CollectionAccountGroupByOutputType = {
    id: string;
    userId: string;
    provider: string | null;
    providerAccountId: string | null;
    providerCustomerCode: string | null;
    status: $Enums.CollectionAccountStatus;
    accountName: string | null;
    accountNumberCiphertext: string | null;
    accountNumberLast4: string | null;
    bankName: string | null;
    currency: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    ledgerAccountId: string | null;
    _count: CollectionAccountCountAggregateOutputType | null;
    _min: CollectionAccountMinAggregateOutputType | null;
    _max: CollectionAccountMaxAggregateOutputType | null;
};
export type GetCollectionAccountGroupByPayload<T extends CollectionAccountGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CollectionAccountGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CollectionAccountGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CollectionAccountGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CollectionAccountGroupByOutputType[P]>;
}>>;
export type CollectionAccountWhereInput = {
    AND?: Prisma.CollectionAccountWhereInput | Prisma.CollectionAccountWhereInput[];
    OR?: Prisma.CollectionAccountWhereInput[];
    NOT?: Prisma.CollectionAccountWhereInput | Prisma.CollectionAccountWhereInput[];
    id?: Prisma.StringFilter<"CollectionAccount"> | string;
    userId?: Prisma.StringFilter<"CollectionAccount"> | string;
    provider?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    providerAccountId?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    providerCustomerCode?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    status?: Prisma.EnumCollectionAccountStatusFilter<"CollectionAccount"> | $Enums.CollectionAccountStatus;
    accountName?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    accountNumberCiphertext?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    accountNumberLast4?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    bankName?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    currency?: Prisma.StringFilter<"CollectionAccount"> | string;
    isActive?: Prisma.BoolFilter<"CollectionAccount"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"CollectionAccount"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CollectionAccount"> | Date | string;
    ledgerAccountId?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    salaryReceipts?: Prisma.SalaryReceiptListRelationFilter;
    ledgerAccount?: Prisma.XOR<Prisma.LedgerAccountNullableScalarRelationFilter, Prisma.LedgerAccountWhereInput> | null;
};
export type CollectionAccountOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerCustomerCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    accountName?: Prisma.SortOrderInput | Prisma.SortOrder;
    accountNumberCiphertext?: Prisma.SortOrderInput | Prisma.SortOrder;
    accountNumberLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    bankName?: Prisma.SortOrderInput | Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    salaryReceipts?: Prisma.SalaryReceiptOrderByRelationAggregateInput;
    ledgerAccount?: Prisma.LedgerAccountOrderByWithRelationInput;
};
export type CollectionAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId?: string;
    ledgerAccountId?: string;
    provider_providerAccountId?: Prisma.CollectionAccountProviderProviderAccountIdCompoundUniqueInput;
    provider_providerCustomerCode?: Prisma.CollectionAccountProviderProviderCustomerCodeCompoundUniqueInput;
    AND?: Prisma.CollectionAccountWhereInput | Prisma.CollectionAccountWhereInput[];
    OR?: Prisma.CollectionAccountWhereInput[];
    NOT?: Prisma.CollectionAccountWhereInput | Prisma.CollectionAccountWhereInput[];
    provider?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    providerAccountId?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    providerCustomerCode?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    status?: Prisma.EnumCollectionAccountStatusFilter<"CollectionAccount"> | $Enums.CollectionAccountStatus;
    accountName?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    accountNumberCiphertext?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    accountNumberLast4?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    bankName?: Prisma.StringNullableFilter<"CollectionAccount"> | string | null;
    currency?: Prisma.StringFilter<"CollectionAccount"> | string;
    isActive?: Prisma.BoolFilter<"CollectionAccount"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"CollectionAccount"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CollectionAccount"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    salaryReceipts?: Prisma.SalaryReceiptListRelationFilter;
    ledgerAccount?: Prisma.XOR<Prisma.LedgerAccountNullableScalarRelationFilter, Prisma.LedgerAccountWhereInput> | null;
}, "id" | "userId" | "ledgerAccountId" | "provider_providerAccountId" | "provider_providerCustomerCode">;
export type CollectionAccountOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    providerCustomerCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    accountName?: Prisma.SortOrderInput | Prisma.SortOrder;
    accountNumberCiphertext?: Prisma.SortOrderInput | Prisma.SortOrder;
    accountNumberLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    bankName?: Prisma.SortOrderInput | Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.CollectionAccountCountOrderByAggregateInput;
    _max?: Prisma.CollectionAccountMaxOrderByAggregateInput;
    _min?: Prisma.CollectionAccountMinOrderByAggregateInput;
};
export type CollectionAccountScalarWhereWithAggregatesInput = {
    AND?: Prisma.CollectionAccountScalarWhereWithAggregatesInput | Prisma.CollectionAccountScalarWhereWithAggregatesInput[];
    OR?: Prisma.CollectionAccountScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CollectionAccountScalarWhereWithAggregatesInput | Prisma.CollectionAccountScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CollectionAccount"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"CollectionAccount"> | string;
    provider?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    providerAccountId?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    providerCustomerCode?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    status?: Prisma.EnumCollectionAccountStatusWithAggregatesFilter<"CollectionAccount"> | $Enums.CollectionAccountStatus;
    accountName?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    accountNumberCiphertext?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    accountNumberLast4?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    bankName?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
    currency?: Prisma.StringWithAggregatesFilter<"CollectionAccount"> | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"CollectionAccount"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CollectionAccount"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"CollectionAccount"> | Date | string;
    ledgerAccountId?: Prisma.StringNullableWithAggregatesFilter<"CollectionAccount"> | string | null;
};
export type CollectionAccountCreateInput = {
    id?: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutCollectionAccountInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutCollectionAccountInput;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutCollectionInput;
};
export type CollectionAccountUncheckedCreateInput = {
    id?: string;
    userId: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutCollectionAccountInput;
};
export type CollectionAccountUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutCollectionAccountNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutCollectionAccountNestedInput;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutCollectionNestedInput;
};
export type CollectionAccountUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountNestedInput;
};
export type CollectionAccountCreateManyInput = {
    id?: string;
    userId: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
};
export type CollectionAccountUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CollectionAccountUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CollectionAccountNullableScalarRelationFilter = {
    is?: Prisma.CollectionAccountWhereInput | null;
    isNot?: Prisma.CollectionAccountWhereInput | null;
};
export type CollectionAccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: string;
    providerAccountId: string;
};
export type CollectionAccountProviderProviderCustomerCodeCompoundUniqueInput = {
    provider: string;
    providerCustomerCode: string;
};
export type CollectionAccountCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerAccountId?: Prisma.SortOrder;
    providerCustomerCode?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    accountName?: Prisma.SortOrder;
    accountNumberCiphertext?: Prisma.SortOrder;
    accountNumberLast4?: Prisma.SortOrder;
    bankName?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type CollectionAccountMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerAccountId?: Prisma.SortOrder;
    providerCustomerCode?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    accountName?: Prisma.SortOrder;
    accountNumberCiphertext?: Prisma.SortOrder;
    accountNumberLast4?: Prisma.SortOrder;
    bankName?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type CollectionAccountMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerAccountId?: Prisma.SortOrder;
    providerCustomerCode?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    accountName?: Prisma.SortOrder;
    accountNumberCiphertext?: Prisma.SortOrder;
    accountNumberLast4?: Prisma.SortOrder;
    bankName?: Prisma.SortOrder;
    currency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    ledgerAccountId?: Prisma.SortOrder;
};
export type CollectionAccountScalarRelationFilter = {
    is?: Prisma.CollectionAccountWhereInput;
    isNot?: Prisma.CollectionAccountWhereInput;
};
export type CollectionAccountCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutUserInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutUserInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutUserInput;
    upsert?: Prisma.CollectionAccountUpsertWithoutUserInput;
    disconnect?: Prisma.CollectionAccountWhereInput | boolean;
    delete?: Prisma.CollectionAccountWhereInput | boolean;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CollectionAccountUpdateToOneWithWhereWithoutUserInput, Prisma.CollectionAccountUpdateWithoutUserInput>, Prisma.CollectionAccountUncheckedUpdateWithoutUserInput>;
};
export type CollectionAccountUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutUserInput;
    upsert?: Prisma.CollectionAccountUpsertWithoutUserInput;
    disconnect?: Prisma.CollectionAccountWhereInput | boolean;
    delete?: Prisma.CollectionAccountWhereInput | boolean;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CollectionAccountUpdateToOneWithWhereWithoutUserInput, Prisma.CollectionAccountUpdateWithoutUserInput>, Prisma.CollectionAccountUncheckedUpdateWithoutUserInput>;
};
export type EnumCollectionAccountStatusFieldUpdateOperationsInput = {
    set?: $Enums.CollectionAccountStatus;
};
export type CollectionAccountCreateNestedOneWithoutSalaryReceiptsInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedCreateWithoutSalaryReceiptsInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutSalaryReceiptsInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUpdateOneRequiredWithoutSalaryReceiptsNestedInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedCreateWithoutSalaryReceiptsInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutSalaryReceiptsInput;
    upsert?: Prisma.CollectionAccountUpsertWithoutSalaryReceiptsInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CollectionAccountUpdateToOneWithWhereWithoutSalaryReceiptsInput, Prisma.CollectionAccountUpdateWithoutSalaryReceiptsInput>, Prisma.CollectionAccountUncheckedUpdateWithoutSalaryReceiptsInput>;
};
export type CollectionAccountCreateNestedOneWithoutLedgerAccountInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutLedgerAccountInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUncheckedCreateNestedOneWithoutLedgerAccountInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutLedgerAccountInput;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUpdateOneWithoutLedgerAccountNestedInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutLedgerAccountInput;
    upsert?: Prisma.CollectionAccountUpsertWithoutLedgerAccountInput;
    disconnect?: Prisma.CollectionAccountWhereInput | boolean;
    delete?: Prisma.CollectionAccountWhereInput | boolean;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CollectionAccountUpdateToOneWithWhereWithoutLedgerAccountInput, Prisma.CollectionAccountUpdateWithoutLedgerAccountInput>, Prisma.CollectionAccountUncheckedUpdateWithoutLedgerAccountInput>;
};
export type CollectionAccountUncheckedUpdateOneWithoutLedgerAccountNestedInput = {
    create?: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
    connectOrCreate?: Prisma.CollectionAccountCreateOrConnectWithoutLedgerAccountInput;
    upsert?: Prisma.CollectionAccountUpsertWithoutLedgerAccountInput;
    disconnect?: Prisma.CollectionAccountWhereInput | boolean;
    delete?: Prisma.CollectionAccountWhereInput | boolean;
    connect?: Prisma.CollectionAccountWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CollectionAccountUpdateToOneWithWhereWithoutLedgerAccountInput, Prisma.CollectionAccountUpdateWithoutLedgerAccountInput>, Prisma.CollectionAccountUncheckedUpdateWithoutLedgerAccountInput>;
};
export type CollectionAccountCreateWithoutUserInput = {
    id?: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutCollectionAccountInput;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutCollectionInput;
};
export type CollectionAccountUncheckedCreateWithoutUserInput = {
    id?: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutCollectionAccountInput;
};
export type CollectionAccountCreateOrConnectWithoutUserInput = {
    where: Prisma.CollectionAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
};
export type CollectionAccountUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutUserInput, Prisma.CollectionAccountUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutUserInput, Prisma.CollectionAccountUncheckedCreateWithoutUserInput>;
    where?: Prisma.CollectionAccountWhereInput;
};
export type CollectionAccountUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.CollectionAccountWhereInput;
    data: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutUserInput, Prisma.CollectionAccountUncheckedUpdateWithoutUserInput>;
};
export type CollectionAccountUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutCollectionAccountNestedInput;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutCollectionNestedInput;
};
export type CollectionAccountUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountNestedInput;
};
export type CollectionAccountCreateWithoutSalaryReceiptsInput = {
    id?: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutCollectionAccountInput;
    ledgerAccount?: Prisma.LedgerAccountCreateNestedOneWithoutCollectionInput;
};
export type CollectionAccountUncheckedCreateWithoutSalaryReceiptsInput = {
    id?: string;
    userId: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    ledgerAccountId?: string | null;
};
export type CollectionAccountCreateOrConnectWithoutSalaryReceiptsInput = {
    where: Prisma.CollectionAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedCreateWithoutSalaryReceiptsInput>;
};
export type CollectionAccountUpsertWithoutSalaryReceiptsInput = {
    update: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedUpdateWithoutSalaryReceiptsInput>;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedCreateWithoutSalaryReceiptsInput>;
    where?: Prisma.CollectionAccountWhereInput;
};
export type CollectionAccountUpdateToOneWithWhereWithoutSalaryReceiptsInput = {
    where?: Prisma.CollectionAccountWhereInput;
    data: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutSalaryReceiptsInput, Prisma.CollectionAccountUncheckedUpdateWithoutSalaryReceiptsInput>;
};
export type CollectionAccountUpdateWithoutSalaryReceiptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutCollectionAccountNestedInput;
    ledgerAccount?: Prisma.LedgerAccountUpdateOneWithoutCollectionNestedInput;
};
export type CollectionAccountUncheckedUpdateWithoutSalaryReceiptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ledgerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CollectionAccountCreateWithoutLedgerAccountInput = {
    id?: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutCollectionAccountInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutCollectionAccountInput;
};
export type CollectionAccountUncheckedCreateWithoutLedgerAccountInput = {
    id?: string;
    userId: string;
    provider?: string | null;
    providerAccountId?: string | null;
    providerCustomerCode?: string | null;
    status?: $Enums.CollectionAccountStatus;
    accountName?: string | null;
    accountNumberCiphertext?: string | null;
    accountNumberLast4?: string | null;
    bankName?: string | null;
    currency?: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutCollectionAccountInput;
};
export type CollectionAccountCreateOrConnectWithoutLedgerAccountInput = {
    where: Prisma.CollectionAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
};
export type CollectionAccountUpsertWithoutLedgerAccountInput = {
    update: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedUpdateWithoutLedgerAccountInput>;
    create: Prisma.XOR<Prisma.CollectionAccountCreateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedCreateWithoutLedgerAccountInput>;
    where?: Prisma.CollectionAccountWhereInput;
};
export type CollectionAccountUpdateToOneWithWhereWithoutLedgerAccountInput = {
    where?: Prisma.CollectionAccountWhereInput;
    data: Prisma.XOR<Prisma.CollectionAccountUpdateWithoutLedgerAccountInput, Prisma.CollectionAccountUncheckedUpdateWithoutLedgerAccountInput>;
};
export type CollectionAccountUpdateWithoutLedgerAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutCollectionAccountNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutCollectionAccountNestedInput;
};
export type CollectionAccountUncheckedUpdateWithoutLedgerAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerAccountId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    providerCustomerCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumCollectionAccountStatusFieldUpdateOperationsInput | $Enums.CollectionAccountStatus;
    accountName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberCiphertext?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accountNumberLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bankName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutCollectionAccountNestedInput;
};
export type CollectionAccountCountOutputType = {
    salaryReceipts: number;
};
export type CollectionAccountCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    salaryReceipts?: boolean | CollectionAccountCountOutputTypeCountSalaryReceiptsArgs;
};
export type CollectionAccountCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountCountOutputTypeSelect<ExtArgs> | null;
};
export type CollectionAccountCountOutputTypeCountSalaryReceiptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryReceiptWhereInput;
};
export type CollectionAccountSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerAccountId?: boolean;
    providerCustomerCode?: boolean;
    status?: boolean;
    accountName?: boolean;
    accountNumberCiphertext?: boolean;
    accountNumberLast4?: boolean;
    bankName?: boolean;
    currency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipts?: boolean | Prisma.CollectionAccount$salaryReceiptsArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
    _count?: boolean | Prisma.CollectionAccountCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["collectionAccount"]>;
export type CollectionAccountSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerAccountId?: boolean;
    providerCustomerCode?: boolean;
    status?: boolean;
    accountName?: boolean;
    accountNumberCiphertext?: boolean;
    accountNumberLast4?: boolean;
    bankName?: boolean;
    currency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
}, ExtArgs["result"]["collectionAccount"]>;
export type CollectionAccountSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerAccountId?: boolean;
    providerCustomerCode?: boolean;
    status?: boolean;
    accountName?: boolean;
    accountNumberCiphertext?: boolean;
    accountNumberLast4?: boolean;
    bankName?: boolean;
    currency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
}, ExtArgs["result"]["collectionAccount"]>;
export type CollectionAccountSelectScalar = {
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerAccountId?: boolean;
    providerCustomerCode?: boolean;
    status?: boolean;
    accountName?: boolean;
    accountNumberCiphertext?: boolean;
    accountNumberLast4?: boolean;
    bankName?: boolean;
    currency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    ledgerAccountId?: boolean;
};
export type CollectionAccountOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "provider" | "providerAccountId" | "providerCustomerCode" | "status" | "accountName" | "accountNumberCiphertext" | "accountNumberLast4" | "bankName" | "currency" | "isActive" | "createdAt" | "updatedAt" | "ledgerAccountId", ExtArgs["result"]["collectionAccount"]>;
export type CollectionAccountInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    salaryReceipts?: boolean | Prisma.CollectionAccount$salaryReceiptsArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
    _count?: boolean | Prisma.CollectionAccountCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CollectionAccountIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
};
export type CollectionAccountIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    ledgerAccount?: boolean | Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>;
};
export type $CollectionAccountPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CollectionAccount";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        salaryReceipts: Prisma.$SalaryReceiptPayload<ExtArgs>[];
        ledgerAccount: Prisma.$LedgerAccountPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        provider: string | null;
        providerAccountId: string | null;
        providerCustomerCode: string | null;
        status: $Enums.CollectionAccountStatus;
        accountName: string | null;
        accountNumberCiphertext: string | null;
        accountNumberLast4: string | null;
        bankName: string | null;
        currency: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        ledgerAccountId: string | null;
    }, ExtArgs["result"]["collectionAccount"]>;
    composites: {};
};
export type CollectionAccountGetPayload<S extends boolean | null | undefined | CollectionAccountDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload, S>;
export type CollectionAccountCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CollectionAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CollectionAccountCountAggregateInputType | true;
};
export interface CollectionAccountDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CollectionAccount'];
        meta: {
            name: 'CollectionAccount';
        };
    };
    findUnique<T extends CollectionAccountFindUniqueArgs>(args: Prisma.SelectSubset<T, CollectionAccountFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CollectionAccountFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CollectionAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CollectionAccountFindFirstArgs>(args?: Prisma.SelectSubset<T, CollectionAccountFindFirstArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CollectionAccountFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CollectionAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CollectionAccountFindManyArgs>(args?: Prisma.SelectSubset<T, CollectionAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CollectionAccountCreateArgs>(args: Prisma.SelectSubset<T, CollectionAccountCreateArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CollectionAccountCreateManyArgs>(args?: Prisma.SelectSubset<T, CollectionAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CollectionAccountCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CollectionAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CollectionAccountDeleteArgs>(args: Prisma.SelectSubset<T, CollectionAccountDeleteArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CollectionAccountUpdateArgs>(args: Prisma.SelectSubset<T, CollectionAccountUpdateArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CollectionAccountDeleteManyArgs>(args?: Prisma.SelectSubset<T, CollectionAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CollectionAccountUpdateManyArgs>(args: Prisma.SelectSubset<T, CollectionAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CollectionAccountUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CollectionAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CollectionAccountUpsertArgs>(args: Prisma.SelectSubset<T, CollectionAccountUpsertArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CollectionAccountCountArgs>(args?: Prisma.Subset<T, CollectionAccountCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CollectionAccountCountAggregateOutputType> : number>;
    aggregate<T extends CollectionAccountAggregateArgs>(args: Prisma.Subset<T, CollectionAccountAggregateArgs>): Prisma.PrismaPromise<GetCollectionAccountAggregateType<T>>;
    groupBy<T extends CollectionAccountGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CollectionAccountGroupByArgs['orderBy'];
    } : {
        orderBy?: CollectionAccountGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CollectionAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollectionAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CollectionAccountFieldRefs;
}
export interface Prisma__CollectionAccountClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    salaryReceipts<T extends Prisma.CollectionAccount$salaryReceiptsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CollectionAccount$salaryReceiptsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ledgerAccount<T extends Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CollectionAccount$ledgerAccountArgs<ExtArgs>>): Prisma.Prisma__LedgerAccountClient<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CollectionAccountFieldRefs {
    readonly id: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly userId: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly provider: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly providerAccountId: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly providerCustomerCode: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly status: Prisma.FieldRef<"CollectionAccount", 'CollectionAccountStatus'>;
    readonly accountName: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly accountNumberCiphertext: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly accountNumberLast4: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly bankName: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly currency: Prisma.FieldRef<"CollectionAccount", 'String'>;
    readonly isActive: Prisma.FieldRef<"CollectionAccount", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"CollectionAccount", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"CollectionAccount", 'DateTime'>;
    readonly ledgerAccountId: Prisma.FieldRef<"CollectionAccount", 'String'>;
}
export type CollectionAccountFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where?: Prisma.CollectionAccountWhereInput;
    orderBy?: Prisma.CollectionAccountOrderByWithRelationInput | Prisma.CollectionAccountOrderByWithRelationInput[];
    cursor?: Prisma.CollectionAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CollectionAccountScalarFieldEnum | Prisma.CollectionAccountScalarFieldEnum[];
};
export type CollectionAccountFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where?: Prisma.CollectionAccountWhereInput;
    orderBy?: Prisma.CollectionAccountOrderByWithRelationInput | Prisma.CollectionAccountOrderByWithRelationInput[];
    cursor?: Prisma.CollectionAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CollectionAccountScalarFieldEnum | Prisma.CollectionAccountScalarFieldEnum[];
};
export type CollectionAccountFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where?: Prisma.CollectionAccountWhereInput;
    orderBy?: Prisma.CollectionAccountOrderByWithRelationInput | Prisma.CollectionAccountOrderByWithRelationInput[];
    cursor?: Prisma.CollectionAccountWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CollectionAccountScalarFieldEnum | Prisma.CollectionAccountScalarFieldEnum[];
};
export type CollectionAccountCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CollectionAccountCreateInput, Prisma.CollectionAccountUncheckedCreateInput>;
};
export type CollectionAccountCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CollectionAccountCreateManyInput | Prisma.CollectionAccountCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CollectionAccountCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    data: Prisma.CollectionAccountCreateManyInput | Prisma.CollectionAccountCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CollectionAccountIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CollectionAccountUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CollectionAccountUpdateInput, Prisma.CollectionAccountUncheckedUpdateInput>;
    where: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CollectionAccountUpdateManyMutationInput, Prisma.CollectionAccountUncheckedUpdateManyInput>;
    where?: Prisma.CollectionAccountWhereInput;
    limit?: number;
};
export type CollectionAccountUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CollectionAccountUpdateManyMutationInput, Prisma.CollectionAccountUncheckedUpdateManyInput>;
    where?: Prisma.CollectionAccountWhereInput;
    limit?: number;
    include?: Prisma.CollectionAccountIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CollectionAccountUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where: Prisma.CollectionAccountWhereUniqueInput;
    create: Prisma.XOR<Prisma.CollectionAccountCreateInput, Prisma.CollectionAccountUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CollectionAccountUpdateInput, Prisma.CollectionAccountUncheckedUpdateInput>;
};
export type CollectionAccountDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where: Prisma.CollectionAccountWhereUniqueInput;
};
export type CollectionAccountDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CollectionAccountWhereInput;
    limit?: number;
};
export type CollectionAccount$salaryReceiptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CollectionAccount$ledgerAccountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LedgerAccountSelect<ExtArgs> | null;
    omit?: Prisma.LedgerAccountOmit<ExtArgs> | null;
    include?: Prisma.LedgerAccountInclude<ExtArgs> | null;
    where?: Prisma.LedgerAccountWhereInput;
};
export type CollectionAccountDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
};
