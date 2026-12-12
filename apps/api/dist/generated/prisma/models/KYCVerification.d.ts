import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type KYCVerificationModel = runtime.Types.Result.DefaultSelection<Prisma.$KYCVerificationPayload>;
export type AggregateKYCVerification = {
    _count: KYCVerificationCountAggregateOutputType | null;
    _min: KYCVerificationMinAggregateOutputType | null;
    _max: KYCVerificationMaxAggregateOutputType | null;
};
export type KYCVerificationMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    provider: string | null;
    providerReference: string | null;
    status: $Enums.KycStatus | null;
    identityType: string | null;
    consentedAt: Date | null;
    failureCode: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type KYCVerificationMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    provider: string | null;
    providerReference: string | null;
    status: $Enums.KycStatus | null;
    identityType: string | null;
    consentedAt: Date | null;
    failureCode: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type KYCVerificationCountAggregateOutputType = {
    id: number;
    userId: number;
    provider: number;
    providerReference: number;
    status: number;
    identityType: number;
    consentedAt: number;
    failureCode: number;
    startedAt: number;
    completedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type KYCVerificationMinAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerReference?: true;
    status?: true;
    identityType?: true;
    consentedAt?: true;
    failureCode?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type KYCVerificationMaxAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerReference?: true;
    status?: true;
    identityType?: true;
    consentedAt?: true;
    failureCode?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type KYCVerificationCountAggregateInputType = {
    id?: true;
    userId?: true;
    provider?: true;
    providerReference?: true;
    status?: true;
    identityType?: true;
    consentedAt?: true;
    failureCode?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type KYCVerificationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KYCVerificationWhereInput;
    orderBy?: Prisma.KYCVerificationOrderByWithRelationInput | Prisma.KYCVerificationOrderByWithRelationInput[];
    cursor?: Prisma.KYCVerificationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | KYCVerificationCountAggregateInputType;
    _min?: KYCVerificationMinAggregateInputType;
    _max?: KYCVerificationMaxAggregateInputType;
};
export type GetKYCVerificationAggregateType<T extends KYCVerificationAggregateArgs> = {
    [P in keyof T & keyof AggregateKYCVerification]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateKYCVerification[P]> : Prisma.GetScalarType<T[P], AggregateKYCVerification[P]>;
};
export type KYCVerificationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KYCVerificationWhereInput;
    orderBy?: Prisma.KYCVerificationOrderByWithAggregationInput | Prisma.KYCVerificationOrderByWithAggregationInput[];
    by: Prisma.KYCVerificationScalarFieldEnum[] | Prisma.KYCVerificationScalarFieldEnum;
    having?: Prisma.KYCVerificationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: KYCVerificationCountAggregateInputType | true;
    _min?: KYCVerificationMinAggregateInputType;
    _max?: KYCVerificationMaxAggregateInputType;
};
export type KYCVerificationGroupByOutputType = {
    id: string;
    userId: string;
    provider: string;
    providerReference: string | null;
    status: $Enums.KycStatus;
    identityType: string | null;
    consentedAt: Date | null;
    failureCode: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: KYCVerificationCountAggregateOutputType | null;
    _min: KYCVerificationMinAggregateOutputType | null;
    _max: KYCVerificationMaxAggregateOutputType | null;
};
export type GetKYCVerificationGroupByPayload<T extends KYCVerificationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<KYCVerificationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof KYCVerificationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], KYCVerificationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], KYCVerificationGroupByOutputType[P]>;
}>>;
export type KYCVerificationWhereInput = {
    AND?: Prisma.KYCVerificationWhereInput | Prisma.KYCVerificationWhereInput[];
    OR?: Prisma.KYCVerificationWhereInput[];
    NOT?: Prisma.KYCVerificationWhereInput | Prisma.KYCVerificationWhereInput[];
    id?: Prisma.StringFilter<"KYCVerification"> | string;
    userId?: Prisma.StringFilter<"KYCVerification"> | string;
    provider?: Prisma.StringFilter<"KYCVerification"> | string;
    providerReference?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    status?: Prisma.EnumKycStatusFilter<"KYCVerification"> | $Enums.KycStatus;
    identityType?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    consentedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    failureCode?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type KYCVerificationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    identityType?: Prisma.SortOrderInput | Prisma.SortOrder;
    consentedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type KYCVerificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    provider_providerReference?: Prisma.KYCVerificationProviderProviderReferenceCompoundUniqueInput;
    AND?: Prisma.KYCVerificationWhereInput | Prisma.KYCVerificationWhereInput[];
    OR?: Prisma.KYCVerificationWhereInput[];
    NOT?: Prisma.KYCVerificationWhereInput | Prisma.KYCVerificationWhereInput[];
    userId?: Prisma.StringFilter<"KYCVerification"> | string;
    provider?: Prisma.StringFilter<"KYCVerification"> | string;
    providerReference?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    status?: Prisma.EnumKycStatusFilter<"KYCVerification"> | $Enums.KycStatus;
    identityType?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    consentedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    failureCode?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "provider_providerReference">;
export type KYCVerificationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    identityType?: Prisma.SortOrderInput | Prisma.SortOrder;
    consentedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.KYCVerificationCountOrderByAggregateInput;
    _max?: Prisma.KYCVerificationMaxOrderByAggregateInput;
    _min?: Prisma.KYCVerificationMinOrderByAggregateInput;
};
export type KYCVerificationScalarWhereWithAggregatesInput = {
    AND?: Prisma.KYCVerificationScalarWhereWithAggregatesInput | Prisma.KYCVerificationScalarWhereWithAggregatesInput[];
    OR?: Prisma.KYCVerificationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.KYCVerificationScalarWhereWithAggregatesInput | Prisma.KYCVerificationScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"KYCVerification"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"KYCVerification"> | string;
    provider?: Prisma.StringWithAggregatesFilter<"KYCVerification"> | string;
    providerReference?: Prisma.StringNullableWithAggregatesFilter<"KYCVerification"> | string | null;
    status?: Prisma.EnumKycStatusWithAggregatesFilter<"KYCVerification"> | $Enums.KycStatus;
    identityType?: Prisma.StringNullableWithAggregatesFilter<"KYCVerification"> | string | null;
    consentedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"KYCVerification"> | Date | string | null;
    failureCode?: Prisma.StringNullableWithAggregatesFilter<"KYCVerification"> | string | null;
    startedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"KYCVerification"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"KYCVerification"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"KYCVerification"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"KYCVerification"> | Date | string;
};
export type KYCVerificationCreateInput = {
    id?: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutVerificationsInput;
};
export type KYCVerificationUncheckedCreateInput = {
    id?: string;
    userId: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type KYCVerificationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVerificationsNestedInput;
};
export type KYCVerificationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationCreateManyInput = {
    id?: string;
    userId: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type KYCVerificationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationListRelationFilter = {
    every?: Prisma.KYCVerificationWhereInput;
    some?: Prisma.KYCVerificationWhereInput;
    none?: Prisma.KYCVerificationWhereInput;
};
export type KYCVerificationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type KYCVerificationProviderProviderReferenceCompoundUniqueInput = {
    provider: string;
    providerReference: string;
};
export type KYCVerificationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    identityType?: Prisma.SortOrder;
    consentedAt?: Prisma.SortOrder;
    failureCode?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type KYCVerificationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    identityType?: Prisma.SortOrder;
    consentedAt?: Prisma.SortOrder;
    failureCode?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type KYCVerificationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    provider?: Prisma.SortOrder;
    providerReference?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    identityType?: Prisma.SortOrder;
    consentedAt?: Prisma.SortOrder;
    failureCode?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type KYCVerificationCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput> | Prisma.KYCVerificationCreateWithoutUserInput[] | Prisma.KYCVerificationUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.KYCVerificationCreateOrConnectWithoutUserInput | Prisma.KYCVerificationCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.KYCVerificationCreateManyUserInputEnvelope;
    connect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
};
export type KYCVerificationUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput> | Prisma.KYCVerificationCreateWithoutUserInput[] | Prisma.KYCVerificationUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.KYCVerificationCreateOrConnectWithoutUserInput | Prisma.KYCVerificationCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.KYCVerificationCreateManyUserInputEnvelope;
    connect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
};
export type KYCVerificationUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput> | Prisma.KYCVerificationCreateWithoutUserInput[] | Prisma.KYCVerificationUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.KYCVerificationCreateOrConnectWithoutUserInput | Prisma.KYCVerificationCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.KYCVerificationUpsertWithWhereUniqueWithoutUserInput | Prisma.KYCVerificationUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.KYCVerificationCreateManyUserInputEnvelope;
    set?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    disconnect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    delete?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    connect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    update?: Prisma.KYCVerificationUpdateWithWhereUniqueWithoutUserInput | Prisma.KYCVerificationUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.KYCVerificationUpdateManyWithWhereWithoutUserInput | Prisma.KYCVerificationUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.KYCVerificationScalarWhereInput | Prisma.KYCVerificationScalarWhereInput[];
};
export type KYCVerificationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput> | Prisma.KYCVerificationCreateWithoutUserInput[] | Prisma.KYCVerificationUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.KYCVerificationCreateOrConnectWithoutUserInput | Prisma.KYCVerificationCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.KYCVerificationUpsertWithWhereUniqueWithoutUserInput | Prisma.KYCVerificationUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.KYCVerificationCreateManyUserInputEnvelope;
    set?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    disconnect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    delete?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    connect?: Prisma.KYCVerificationWhereUniqueInput | Prisma.KYCVerificationWhereUniqueInput[];
    update?: Prisma.KYCVerificationUpdateWithWhereUniqueWithoutUserInput | Prisma.KYCVerificationUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.KYCVerificationUpdateManyWithWhereWithoutUserInput | Prisma.KYCVerificationUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.KYCVerificationScalarWhereInput | Prisma.KYCVerificationScalarWhereInput[];
};
export type EnumKycStatusFieldUpdateOperationsInput = {
    set?: $Enums.KycStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type KYCVerificationCreateWithoutUserInput = {
    id?: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type KYCVerificationUncheckedCreateWithoutUserInput = {
    id?: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type KYCVerificationCreateOrConnectWithoutUserInput = {
    where: Prisma.KYCVerificationWhereUniqueInput;
    create: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput>;
};
export type KYCVerificationCreateManyUserInputEnvelope = {
    data: Prisma.KYCVerificationCreateManyUserInput | Prisma.KYCVerificationCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type KYCVerificationUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.KYCVerificationWhereUniqueInput;
    update: Prisma.XOR<Prisma.KYCVerificationUpdateWithoutUserInput, Prisma.KYCVerificationUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.KYCVerificationCreateWithoutUserInput, Prisma.KYCVerificationUncheckedCreateWithoutUserInput>;
};
export type KYCVerificationUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.KYCVerificationWhereUniqueInput;
    data: Prisma.XOR<Prisma.KYCVerificationUpdateWithoutUserInput, Prisma.KYCVerificationUncheckedUpdateWithoutUserInput>;
};
export type KYCVerificationUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.KYCVerificationScalarWhereInput;
    data: Prisma.XOR<Prisma.KYCVerificationUpdateManyMutationInput, Prisma.KYCVerificationUncheckedUpdateManyWithoutUserInput>;
};
export type KYCVerificationScalarWhereInput = {
    AND?: Prisma.KYCVerificationScalarWhereInput | Prisma.KYCVerificationScalarWhereInput[];
    OR?: Prisma.KYCVerificationScalarWhereInput[];
    NOT?: Prisma.KYCVerificationScalarWhereInput | Prisma.KYCVerificationScalarWhereInput[];
    id?: Prisma.StringFilter<"KYCVerification"> | string;
    userId?: Prisma.StringFilter<"KYCVerification"> | string;
    provider?: Prisma.StringFilter<"KYCVerification"> | string;
    providerReference?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    status?: Prisma.EnumKycStatusFilter<"KYCVerification"> | $Enums.KycStatus;
    identityType?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    consentedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    failureCode?: Prisma.StringNullableFilter<"KYCVerification"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"KYCVerification"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"KYCVerification"> | Date | string;
};
export type KYCVerificationCreateManyUserInput = {
    id?: string;
    provider: string;
    providerReference?: string | null;
    status?: $Enums.KycStatus;
    identityType?: string | null;
    consentedAt?: Date | string | null;
    failureCode?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type KYCVerificationUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    provider?: Prisma.StringFieldUpdateOperationsInput | string;
    providerReference?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumKycStatusFieldUpdateOperationsInput | $Enums.KycStatus;
    identityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    consentedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type KYCVerificationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerReference?: boolean;
    status?: boolean;
    identityType?: boolean;
    consentedAt?: boolean;
    failureCode?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["kYCVerification"]>;
export type KYCVerificationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerReference?: boolean;
    status?: boolean;
    identityType?: boolean;
    consentedAt?: boolean;
    failureCode?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["kYCVerification"]>;
export type KYCVerificationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerReference?: boolean;
    status?: boolean;
    identityType?: boolean;
    consentedAt?: boolean;
    failureCode?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["kYCVerification"]>;
export type KYCVerificationSelectScalar = {
    id?: boolean;
    userId?: boolean;
    provider?: boolean;
    providerReference?: boolean;
    status?: boolean;
    identityType?: boolean;
    consentedAt?: boolean;
    failureCode?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type KYCVerificationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "provider" | "providerReference" | "status" | "identityType" | "consentedAt" | "failureCode" | "startedAt" | "completedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["kYCVerification"]>;
export type KYCVerificationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type KYCVerificationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type KYCVerificationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $KYCVerificationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "KYCVerification";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        provider: string;
        providerReference: string | null;
        status: $Enums.KycStatus;
        identityType: string | null;
        consentedAt: Date | null;
        failureCode: string | null;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["kYCVerification"]>;
    composites: {};
};
export type KYCVerificationGetPayload<S extends boolean | null | undefined | KYCVerificationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload, S>;
export type KYCVerificationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<KYCVerificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: KYCVerificationCountAggregateInputType | true;
};
export interface KYCVerificationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['KYCVerification'];
        meta: {
            name: 'KYCVerification';
        };
    };
    findUnique<T extends KYCVerificationFindUniqueArgs>(args: Prisma.SelectSubset<T, KYCVerificationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends KYCVerificationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, KYCVerificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends KYCVerificationFindFirstArgs>(args?: Prisma.SelectSubset<T, KYCVerificationFindFirstArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends KYCVerificationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, KYCVerificationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends KYCVerificationFindManyArgs>(args?: Prisma.SelectSubset<T, KYCVerificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends KYCVerificationCreateArgs>(args: Prisma.SelectSubset<T, KYCVerificationCreateArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends KYCVerificationCreateManyArgs>(args?: Prisma.SelectSubset<T, KYCVerificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends KYCVerificationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, KYCVerificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends KYCVerificationDeleteArgs>(args: Prisma.SelectSubset<T, KYCVerificationDeleteArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends KYCVerificationUpdateArgs>(args: Prisma.SelectSubset<T, KYCVerificationUpdateArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends KYCVerificationDeleteManyArgs>(args?: Prisma.SelectSubset<T, KYCVerificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends KYCVerificationUpdateManyArgs>(args: Prisma.SelectSubset<T, KYCVerificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends KYCVerificationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, KYCVerificationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends KYCVerificationUpsertArgs>(args: Prisma.SelectSubset<T, KYCVerificationUpsertArgs<ExtArgs>>): Prisma.Prisma__KYCVerificationClient<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends KYCVerificationCountArgs>(args?: Prisma.Subset<T, KYCVerificationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], KYCVerificationCountAggregateOutputType> : number>;
    aggregate<T extends KYCVerificationAggregateArgs>(args: Prisma.Subset<T, KYCVerificationAggregateArgs>): Prisma.PrismaPromise<GetKYCVerificationAggregateType<T>>;
    groupBy<T extends KYCVerificationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: KYCVerificationGroupByArgs['orderBy'];
    } : {
        orderBy?: KYCVerificationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, KYCVerificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKYCVerificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: KYCVerificationFieldRefs;
}
export interface Prisma__KYCVerificationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface KYCVerificationFieldRefs {
    readonly id: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly userId: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly provider: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly providerReference: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly status: Prisma.FieldRef<"KYCVerification", 'KycStatus'>;
    readonly identityType: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly consentedAt: Prisma.FieldRef<"KYCVerification", 'DateTime'>;
    readonly failureCode: Prisma.FieldRef<"KYCVerification", 'String'>;
    readonly startedAt: Prisma.FieldRef<"KYCVerification", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"KYCVerification", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"KYCVerification", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"KYCVerification", 'DateTime'>;
}
export type KYCVerificationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where: Prisma.KYCVerificationWhereUniqueInput;
};
export type KYCVerificationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where: Prisma.KYCVerificationWhereUniqueInput;
};
export type KYCVerificationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where?: Prisma.KYCVerificationWhereInput;
    orderBy?: Prisma.KYCVerificationOrderByWithRelationInput | Prisma.KYCVerificationOrderByWithRelationInput[];
    cursor?: Prisma.KYCVerificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KYCVerificationScalarFieldEnum | Prisma.KYCVerificationScalarFieldEnum[];
};
export type KYCVerificationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where?: Prisma.KYCVerificationWhereInput;
    orderBy?: Prisma.KYCVerificationOrderByWithRelationInput | Prisma.KYCVerificationOrderByWithRelationInput[];
    cursor?: Prisma.KYCVerificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KYCVerificationScalarFieldEnum | Prisma.KYCVerificationScalarFieldEnum[];
};
export type KYCVerificationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where?: Prisma.KYCVerificationWhereInput;
    orderBy?: Prisma.KYCVerificationOrderByWithRelationInput | Prisma.KYCVerificationOrderByWithRelationInput[];
    cursor?: Prisma.KYCVerificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KYCVerificationScalarFieldEnum | Prisma.KYCVerificationScalarFieldEnum[];
};
export type KYCVerificationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KYCVerificationCreateInput, Prisma.KYCVerificationUncheckedCreateInput>;
};
export type KYCVerificationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.KYCVerificationCreateManyInput | Prisma.KYCVerificationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type KYCVerificationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    data: Prisma.KYCVerificationCreateManyInput | Prisma.KYCVerificationCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.KYCVerificationIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type KYCVerificationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KYCVerificationUpdateInput, Prisma.KYCVerificationUncheckedUpdateInput>;
    where: Prisma.KYCVerificationWhereUniqueInput;
};
export type KYCVerificationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.KYCVerificationUpdateManyMutationInput, Prisma.KYCVerificationUncheckedUpdateManyInput>;
    where?: Prisma.KYCVerificationWhereInput;
    limit?: number;
};
export type KYCVerificationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KYCVerificationUpdateManyMutationInput, Prisma.KYCVerificationUncheckedUpdateManyInput>;
    where?: Prisma.KYCVerificationWhereInput;
    limit?: number;
    include?: Prisma.KYCVerificationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type KYCVerificationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where: Prisma.KYCVerificationWhereUniqueInput;
    create: Prisma.XOR<Prisma.KYCVerificationCreateInput, Prisma.KYCVerificationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.KYCVerificationUpdateInput, Prisma.KYCVerificationUncheckedUpdateInput>;
};
export type KYCVerificationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
    where: Prisma.KYCVerificationWhereUniqueInput;
};
export type KYCVerificationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KYCVerificationWhereInput;
    limit?: number;
};
export type KYCVerificationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KYCVerificationSelect<ExtArgs> | null;
    omit?: Prisma.KYCVerificationOmit<ExtArgs> | null;
    include?: Prisma.KYCVerificationInclude<ExtArgs> | null;
};
