import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    authUserId: string | null;
    email: string | null;
    role: $Enums.UserRole | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    authUserId: string | null;
    email: string | null;
    role: $Enums.UserRole | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    authUserId: number;
    email: number;
    role: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    authUserId?: true;
    email?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    authUserId?: true;
    email?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    authUserId?: true;
    email?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserCountAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    authUserId: string;
    email: string;
    role: $Enums.UserRole;
    createdAt: Date;
    updatedAt: Date;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    authUserId?: Prisma.UuidFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumUserRoleFilter<"User"> | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    profile?: Prisma.XOR<Prisma.UserProfileNullableScalarRelationFilter, Prisma.UserProfileWhereInput> | null;
    verifications?: Prisma.KYCVerificationListRelationFilter;
    collectionAccount?: Prisma.XOR<Prisma.CollectionAccountNullableScalarRelationFilter, Prisma.CollectionAccountWhereInput> | null;
    wallets?: Prisma.WalletListRelationFilter;
    beneficiaries?: Prisma.BeneficiaryListRelationFilter;
    splitRules?: Prisma.SplitRuleListRelationFilter;
    salaryReceipts?: Prisma.SalaryReceiptListRelationFilter;
    splitExecutions?: Prisma.SplitExecutionListRelationFilter;
    ledgerAccounts?: Prisma.LedgerAccountListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    auditEvents?: Prisma.AuditLogListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    authUserId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    profile?: Prisma.UserProfileOrderByWithRelationInput;
    verifications?: Prisma.KYCVerificationOrderByRelationAggregateInput;
    collectionAccount?: Prisma.CollectionAccountOrderByWithRelationInput;
    wallets?: Prisma.WalletOrderByRelationAggregateInput;
    beneficiaries?: Prisma.BeneficiaryOrderByRelationAggregateInput;
    splitRules?: Prisma.SplitRuleOrderByRelationAggregateInput;
    salaryReceipts?: Prisma.SalaryReceiptOrderByRelationAggregateInput;
    splitExecutions?: Prisma.SplitExecutionOrderByRelationAggregateInput;
    ledgerAccounts?: Prisma.LedgerAccountOrderByRelationAggregateInput;
    notifications?: Prisma.NotificationOrderByRelationAggregateInput;
    auditEvents?: Prisma.AuditLogOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    authUserId?: string;
    email?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    role?: Prisma.EnumUserRoleFilter<"User"> | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    profile?: Prisma.XOR<Prisma.UserProfileNullableScalarRelationFilter, Prisma.UserProfileWhereInput> | null;
    verifications?: Prisma.KYCVerificationListRelationFilter;
    collectionAccount?: Prisma.XOR<Prisma.CollectionAccountNullableScalarRelationFilter, Prisma.CollectionAccountWhereInput> | null;
    wallets?: Prisma.WalletListRelationFilter;
    beneficiaries?: Prisma.BeneficiaryListRelationFilter;
    splitRules?: Prisma.SplitRuleListRelationFilter;
    salaryReceipts?: Prisma.SalaryReceiptListRelationFilter;
    splitExecutions?: Prisma.SplitExecutionListRelationFilter;
    ledgerAccounts?: Prisma.LedgerAccountListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    auditEvents?: Prisma.AuditLogListRelationFilter;
}, "id" | "authUserId" | "email">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    authUserId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    authUserId?: Prisma.UuidWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    role?: Prisma.EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    authUserId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    authUserId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    authUserId?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UserCreateNestedOneWithoutProfileInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProfileInput, Prisma.UserUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProfileInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutProfileNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProfileInput, Prisma.UserUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProfileInput;
    upsert?: Prisma.UserUpsertWithoutProfileInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutProfileInput, Prisma.UserUpdateWithoutProfileInput>, Prisma.UserUncheckedUpdateWithoutProfileInput>;
};
export type UserCreateNestedOneWithoutVerificationsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutVerificationsInput, Prisma.UserUncheckedCreateWithoutVerificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutVerificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutVerificationsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutVerificationsInput, Prisma.UserUncheckedCreateWithoutVerificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutVerificationsInput;
    upsert?: Prisma.UserUpsertWithoutVerificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutVerificationsInput, Prisma.UserUpdateWithoutVerificationsInput>, Prisma.UserUncheckedUpdateWithoutVerificationsInput>;
};
export type UserCreateNestedOneWithoutCollectionAccountInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCollectionAccountInput, Prisma.UserUncheckedCreateWithoutCollectionAccountInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCollectionAccountInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCollectionAccountNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCollectionAccountInput, Prisma.UserUncheckedCreateWithoutCollectionAccountInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCollectionAccountInput;
    upsert?: Prisma.UserUpsertWithoutCollectionAccountInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCollectionAccountInput, Prisma.UserUpdateWithoutCollectionAccountInput>, Prisma.UserUncheckedUpdateWithoutCollectionAccountInput>;
};
export type UserCreateNestedOneWithoutWalletsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutWalletsInput, Prisma.UserUncheckedCreateWithoutWalletsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutWalletsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutWalletsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutWalletsInput, Prisma.UserUncheckedCreateWithoutWalletsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutWalletsInput;
    upsert?: Prisma.UserUpsertWithoutWalletsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutWalletsInput, Prisma.UserUpdateWithoutWalletsInput>, Prisma.UserUncheckedUpdateWithoutWalletsInput>;
};
export type UserCreateNestedOneWithoutBeneficiariesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBeneficiariesInput, Prisma.UserUncheckedCreateWithoutBeneficiariesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBeneficiariesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutBeneficiariesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBeneficiariesInput, Prisma.UserUncheckedCreateWithoutBeneficiariesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBeneficiariesInput;
    upsert?: Prisma.UserUpsertWithoutBeneficiariesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutBeneficiariesInput, Prisma.UserUpdateWithoutBeneficiariesInput>, Prisma.UserUncheckedUpdateWithoutBeneficiariesInput>;
};
export type UserCreateNestedOneWithoutSplitRulesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSplitRulesInput, Prisma.UserUncheckedCreateWithoutSplitRulesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSplitRulesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSplitRulesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSplitRulesInput, Prisma.UserUncheckedCreateWithoutSplitRulesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSplitRulesInput;
    upsert?: Prisma.UserUpsertWithoutSplitRulesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSplitRulesInput, Prisma.UserUpdateWithoutSplitRulesInput>, Prisma.UserUncheckedUpdateWithoutSplitRulesInput>;
};
export type UserCreateNestedOneWithoutSalaryReceiptsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSalaryReceiptsInput, Prisma.UserUncheckedCreateWithoutSalaryReceiptsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSalaryReceiptsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSalaryReceiptsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSalaryReceiptsInput, Prisma.UserUncheckedCreateWithoutSalaryReceiptsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSalaryReceiptsInput;
    upsert?: Prisma.UserUpsertWithoutSalaryReceiptsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSalaryReceiptsInput, Prisma.UserUpdateWithoutSalaryReceiptsInput>, Prisma.UserUncheckedUpdateWithoutSalaryReceiptsInput>;
};
export type UserCreateNestedOneWithoutSplitExecutionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSplitExecutionsInput, Prisma.UserUncheckedCreateWithoutSplitExecutionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSplitExecutionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSplitExecutionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSplitExecutionsInput, Prisma.UserUncheckedCreateWithoutSplitExecutionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSplitExecutionsInput;
    upsert?: Prisma.UserUpsertWithoutSplitExecutionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSplitExecutionsInput, Prisma.UserUpdateWithoutSplitExecutionsInput>, Prisma.UserUncheckedUpdateWithoutSplitExecutionsInput>;
};
export type UserCreateNestedOneWithoutLedgerAccountsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLedgerAccountsInput, Prisma.UserUncheckedCreateWithoutLedgerAccountsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLedgerAccountsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutLedgerAccountsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLedgerAccountsInput, Prisma.UserUncheckedCreateWithoutLedgerAccountsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLedgerAccountsInput;
    upsert?: Prisma.UserUpsertWithoutLedgerAccountsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutLedgerAccountsInput, Prisma.UserUpdateWithoutLedgerAccountsInput>, Prisma.UserUncheckedUpdateWithoutLedgerAccountsInput>;
};
export type UserCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.UserUpsertWithoutNotificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutNotificationsInput, Prisma.UserUpdateWithoutNotificationsInput>, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserCreateNestedOneWithoutAuditEventsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditEventsInput, Prisma.UserUncheckedCreateWithoutAuditEventsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditEventsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutAuditEventsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditEventsInput, Prisma.UserUncheckedCreateWithoutAuditEventsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditEventsInput;
    upsert?: Prisma.UserUpsertWithoutAuditEventsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAuditEventsInput, Prisma.UserUpdateWithoutAuditEventsInput>, Prisma.UserUncheckedUpdateWithoutAuditEventsInput>;
};
export type UserCreateWithoutProfileInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutProfileInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutProfileInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutProfileInput, Prisma.UserUncheckedCreateWithoutProfileInput>;
};
export type UserUpsertWithoutProfileInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutProfileInput, Prisma.UserUncheckedUpdateWithoutProfileInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutProfileInput, Prisma.UserUncheckedCreateWithoutProfileInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutProfileInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutProfileInput, Prisma.UserUncheckedUpdateWithoutProfileInput>;
};
export type UserUpdateWithoutProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutVerificationsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutVerificationsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutVerificationsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutVerificationsInput, Prisma.UserUncheckedCreateWithoutVerificationsInput>;
};
export type UserUpsertWithoutVerificationsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutVerificationsInput, Prisma.UserUncheckedUpdateWithoutVerificationsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutVerificationsInput, Prisma.UserUncheckedCreateWithoutVerificationsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutVerificationsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutVerificationsInput, Prisma.UserUncheckedUpdateWithoutVerificationsInput>;
};
export type UserUpdateWithoutVerificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutVerificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutCollectionAccountInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutCollectionAccountInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutCollectionAccountInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCollectionAccountInput, Prisma.UserUncheckedCreateWithoutCollectionAccountInput>;
};
export type UserUpsertWithoutCollectionAccountInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCollectionAccountInput, Prisma.UserUncheckedUpdateWithoutCollectionAccountInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCollectionAccountInput, Prisma.UserUncheckedCreateWithoutCollectionAccountInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCollectionAccountInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCollectionAccountInput, Prisma.UserUncheckedUpdateWithoutCollectionAccountInput>;
};
export type UserUpdateWithoutCollectionAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutCollectionAccountInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutWalletsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutWalletsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutWalletsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutWalletsInput, Prisma.UserUncheckedCreateWithoutWalletsInput>;
};
export type UserUpsertWithoutWalletsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutWalletsInput, Prisma.UserUncheckedUpdateWithoutWalletsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutWalletsInput, Prisma.UserUncheckedCreateWithoutWalletsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutWalletsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutWalletsInput, Prisma.UserUncheckedUpdateWithoutWalletsInput>;
};
export type UserUpdateWithoutWalletsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutWalletsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutBeneficiariesInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutBeneficiariesInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutBeneficiariesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutBeneficiariesInput, Prisma.UserUncheckedCreateWithoutBeneficiariesInput>;
};
export type UserUpsertWithoutBeneficiariesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutBeneficiariesInput, Prisma.UserUncheckedUpdateWithoutBeneficiariesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutBeneficiariesInput, Prisma.UserUncheckedCreateWithoutBeneficiariesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutBeneficiariesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutBeneficiariesInput, Prisma.UserUncheckedUpdateWithoutBeneficiariesInput>;
};
export type UserUpdateWithoutBeneficiariesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutBeneficiariesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutSplitRulesInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutSplitRulesInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutSplitRulesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSplitRulesInput, Prisma.UserUncheckedCreateWithoutSplitRulesInput>;
};
export type UserUpsertWithoutSplitRulesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSplitRulesInput, Prisma.UserUncheckedUpdateWithoutSplitRulesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSplitRulesInput, Prisma.UserUncheckedCreateWithoutSplitRulesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSplitRulesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSplitRulesInput, Prisma.UserUncheckedUpdateWithoutSplitRulesInput>;
};
export type UserUpdateWithoutSplitRulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutSplitRulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutSalaryReceiptsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutSalaryReceiptsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutSalaryReceiptsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSalaryReceiptsInput, Prisma.UserUncheckedCreateWithoutSalaryReceiptsInput>;
};
export type UserUpsertWithoutSalaryReceiptsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSalaryReceiptsInput, Prisma.UserUncheckedUpdateWithoutSalaryReceiptsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSalaryReceiptsInput, Prisma.UserUncheckedCreateWithoutSalaryReceiptsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSalaryReceiptsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSalaryReceiptsInput, Prisma.UserUncheckedUpdateWithoutSalaryReceiptsInput>;
};
export type UserUpdateWithoutSalaryReceiptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutSalaryReceiptsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutSplitExecutionsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutSplitExecutionsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutSplitExecutionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSplitExecutionsInput, Prisma.UserUncheckedCreateWithoutSplitExecutionsInput>;
};
export type UserUpsertWithoutSplitExecutionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSplitExecutionsInput, Prisma.UserUncheckedUpdateWithoutSplitExecutionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSplitExecutionsInput, Prisma.UserUncheckedCreateWithoutSplitExecutionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSplitExecutionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSplitExecutionsInput, Prisma.UserUncheckedUpdateWithoutSplitExecutionsInput>;
};
export type UserUpdateWithoutSplitExecutionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutSplitExecutionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutLedgerAccountsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutLedgerAccountsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutLedgerAccountsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutLedgerAccountsInput, Prisma.UserUncheckedCreateWithoutLedgerAccountsInput>;
};
export type UserUpsertWithoutLedgerAccountsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutLedgerAccountsInput, Prisma.UserUncheckedUpdateWithoutLedgerAccountsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutLedgerAccountsInput, Prisma.UserUncheckedCreateWithoutLedgerAccountsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutLedgerAccountsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutLedgerAccountsInput, Prisma.UserUncheckedUpdateWithoutLedgerAccountsInput>;
};
export type UserUpdateWithoutLedgerAccountsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutLedgerAccountsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutNotificationsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogCreateNestedManyWithoutActorInput;
};
export type UserUncheckedCreateWithoutNotificationsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    auditEvents?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorInput;
};
export type UserCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
};
export type UserUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUpdateManyWithoutActorNestedInput;
};
export type UserUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    auditEvents?: Prisma.AuditLogUncheckedUpdateManyWithoutActorNestedInput;
};
export type UserCreateWithoutAuditEventsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutAuditEventsInput = {
    id?: string;
    authUserId: string;
    email: string;
    role?: $Enums.UserRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile?: Prisma.UserProfileUncheckedCreateNestedOneWithoutUserInput;
    verifications?: Prisma.KYCVerificationUncheckedCreateNestedManyWithoutUserInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedCreateNestedOneWithoutUserInput;
    wallets?: Prisma.WalletUncheckedCreateNestedManyWithoutUserInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedCreateNestedManyWithoutUserInput;
    splitRules?: Prisma.SplitRuleUncheckedCreateNestedManyWithoutUserInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedCreateNestedManyWithoutUserInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedCreateNestedManyWithoutUserInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedCreateNestedManyWithoutUserInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutAuditEventsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditEventsInput, Prisma.UserUncheckedCreateWithoutAuditEventsInput>;
};
export type UserUpsertWithoutAuditEventsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAuditEventsInput, Prisma.UserUncheckedUpdateWithoutAuditEventsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditEventsInput, Prisma.UserUncheckedCreateWithoutAuditEventsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAuditEventsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAuditEventsInput, Prisma.UserUncheckedUpdateWithoutAuditEventsInput>;
};
export type UserUpdateWithoutAuditEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutAuditEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authUserId?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.UserProfileUncheckedUpdateOneWithoutUserNestedInput;
    verifications?: Prisma.KYCVerificationUncheckedUpdateManyWithoutUserNestedInput;
    collectionAccount?: Prisma.CollectionAccountUncheckedUpdateOneWithoutUserNestedInput;
    wallets?: Prisma.WalletUncheckedUpdateManyWithoutUserNestedInput;
    beneficiaries?: Prisma.BeneficiaryUncheckedUpdateManyWithoutUserNestedInput;
    splitRules?: Prisma.SplitRuleUncheckedUpdateManyWithoutUserNestedInput;
    salaryReceipts?: Prisma.SalaryReceiptUncheckedUpdateManyWithoutUserNestedInput;
    splitExecutions?: Prisma.SplitExecutionUncheckedUpdateManyWithoutUserNestedInput;
    ledgerAccounts?: Prisma.LedgerAccountUncheckedUpdateManyWithoutUserNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCountOutputType = {
    verifications: number;
    wallets: number;
    beneficiaries: number;
    splitRules: number;
    salaryReceipts: number;
    splitExecutions: number;
    ledgerAccounts: number;
    notifications: number;
    auditEvents: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    verifications?: boolean | UserCountOutputTypeCountVerificationsArgs;
    wallets?: boolean | UserCountOutputTypeCountWalletsArgs;
    beneficiaries?: boolean | UserCountOutputTypeCountBeneficiariesArgs;
    splitRules?: boolean | UserCountOutputTypeCountSplitRulesArgs;
    salaryReceipts?: boolean | UserCountOutputTypeCountSalaryReceiptsArgs;
    splitExecutions?: boolean | UserCountOutputTypeCountSplitExecutionsArgs;
    ledgerAccounts?: boolean | UserCountOutputTypeCountLedgerAccountsArgs;
    notifications?: boolean | UserCountOutputTypeCountNotificationsArgs;
    auditEvents?: boolean | UserCountOutputTypeCountAuditEventsArgs;
};
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
export type UserCountOutputTypeCountVerificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KYCVerificationWhereInput;
};
export type UserCountOutputTypeCountWalletsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WalletWhereInput;
};
export type UserCountOutputTypeCountBeneficiariesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BeneficiaryWhereInput;
};
export type UserCountOutputTypeCountSplitRulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitRuleWhereInput;
};
export type UserCountOutputTypeCountSalaryReceiptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryReceiptWhereInput;
};
export type UserCountOutputTypeCountSplitExecutionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SplitExecutionWhereInput;
};
export type UserCountOutputTypeCountLedgerAccountsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LedgerAccountWhereInput;
};
export type UserCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
export type UserCountOutputTypeCountAuditEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    authUserId?: boolean;
    email?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    profile?: boolean | Prisma.User$profileArgs<ExtArgs>;
    verifications?: boolean | Prisma.User$verificationsArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.User$collectionAccountArgs<ExtArgs>;
    wallets?: boolean | Prisma.User$walletsArgs<ExtArgs>;
    beneficiaries?: boolean | Prisma.User$beneficiariesArgs<ExtArgs>;
    splitRules?: boolean | Prisma.User$splitRulesArgs<ExtArgs>;
    salaryReceipts?: boolean | Prisma.User$salaryReceiptsArgs<ExtArgs>;
    splitExecutions?: boolean | Prisma.User$splitExecutionsArgs<ExtArgs>;
    ledgerAccounts?: boolean | Prisma.User$ledgerAccountsArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    auditEvents?: boolean | Prisma.User$auditEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    authUserId?: boolean;
    email?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    authUserId?: boolean;
    email?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    authUserId?: boolean;
    email?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "authUserId" | "email" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.User$profileArgs<ExtArgs>;
    verifications?: boolean | Prisma.User$verificationsArgs<ExtArgs>;
    collectionAccount?: boolean | Prisma.User$collectionAccountArgs<ExtArgs>;
    wallets?: boolean | Prisma.User$walletsArgs<ExtArgs>;
    beneficiaries?: boolean | Prisma.User$beneficiariesArgs<ExtArgs>;
    splitRules?: boolean | Prisma.User$splitRulesArgs<ExtArgs>;
    salaryReceipts?: boolean | Prisma.User$salaryReceiptsArgs<ExtArgs>;
    splitExecutions?: boolean | Prisma.User$splitExecutionsArgs<ExtArgs>;
    ledgerAccounts?: boolean | Prisma.User$ledgerAccountsArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    auditEvents?: boolean | Prisma.User$auditEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        profile: Prisma.$UserProfilePayload<ExtArgs> | null;
        verifications: Prisma.$KYCVerificationPayload<ExtArgs>[];
        collectionAccount: Prisma.$CollectionAccountPayload<ExtArgs> | null;
        wallets: Prisma.$WalletPayload<ExtArgs>[];
        beneficiaries: Prisma.$BeneficiaryPayload<ExtArgs>[];
        splitRules: Prisma.$SplitRulePayload<ExtArgs>[];
        salaryReceipts: Prisma.$SalaryReceiptPayload<ExtArgs>[];
        splitExecutions: Prisma.$SplitExecutionPayload<ExtArgs>[];
        ledgerAccounts: Prisma.$LedgerAccountPayload<ExtArgs>[];
        notifications: Prisma.$NotificationPayload<ExtArgs>[];
        auditEvents: Prisma.$AuditLogPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        authUserId: string;
        email: string;
        role: $Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserFieldRefs;
}
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profile<T extends Prisma.User$profileArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$profileArgs<ExtArgs>>): Prisma.Prisma__UserProfileClient<runtime.Types.Result.GetResult<Prisma.$UserProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    verifications<T extends Prisma.User$verificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$verificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KYCVerificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    collectionAccount<T extends Prisma.User$collectionAccountArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$collectionAccountArgs<ExtArgs>>): Prisma.Prisma__CollectionAccountClient<runtime.Types.Result.GetResult<Prisma.$CollectionAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    wallets<T extends Prisma.User$walletsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$walletsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WalletPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    beneficiaries<T extends Prisma.User$beneficiariesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$beneficiariesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BeneficiaryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    splitRules<T extends Prisma.User$splitRulesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$splitRulesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    salaryReceipts<T extends Prisma.User$salaryReceiptsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$salaryReceiptsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryReceiptPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    splitExecutions<T extends Prisma.User$splitExecutionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$splitExecutionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SplitExecutionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ledgerAccounts<T extends Prisma.User$ledgerAccountsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$ledgerAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LedgerAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.User$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditEvents<T extends Prisma.User$auditEventsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$auditEventsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly authUserId: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'UserRole'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    where: Prisma.UserWhereUniqueInput;
};
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type User$profileArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserProfileSelect<ExtArgs> | null;
    omit?: Prisma.UserProfileOmit<ExtArgs> | null;
    include?: Prisma.UserProfileInclude<ExtArgs> | null;
    where?: Prisma.UserProfileWhereInput;
};
export type User$verificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$collectionAccountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CollectionAccountSelect<ExtArgs> | null;
    omit?: Prisma.CollectionAccountOmit<ExtArgs> | null;
    include?: Prisma.CollectionAccountInclude<ExtArgs> | null;
    where?: Prisma.CollectionAccountWhereInput;
};
export type User$walletsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$beneficiariesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BeneficiarySelect<ExtArgs> | null;
    omit?: Prisma.BeneficiaryOmit<ExtArgs> | null;
    include?: Prisma.BeneficiaryInclude<ExtArgs> | null;
    where?: Prisma.BeneficiaryWhereInput;
    orderBy?: Prisma.BeneficiaryOrderByWithRelationInput | Prisma.BeneficiaryOrderByWithRelationInput[];
    cursor?: Prisma.BeneficiaryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BeneficiaryScalarFieldEnum | Prisma.BeneficiaryScalarFieldEnum[];
};
export type User$splitRulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$salaryReceiptsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$splitExecutionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$ledgerAccountsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NotificationSelect<ExtArgs> | null;
    omit?: Prisma.NotificationOmit<ExtArgs> | null;
    include?: Prisma.NotificationInclude<ExtArgs> | null;
    where?: Prisma.NotificationWhereInput;
    orderBy?: Prisma.NotificationOrderByWithRelationInput | Prisma.NotificationOrderByWithRelationInput[];
    cursor?: Prisma.NotificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationScalarFieldEnum | Prisma.NotificationScalarFieldEnum[];
};
export type User$auditEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogOmit<ExtArgs> | null;
    include?: Prisma.AuditLogInclude<ExtArgs> | null;
    where?: Prisma.AuditLogWhereInput;
    orderBy?: Prisma.AuditLogOrderByWithRelationInput | Prisma.AuditLogOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogScalarFieldEnum | Prisma.AuditLogScalarFieldEnum[];
};
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
};
