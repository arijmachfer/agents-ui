
export type Gender  = 'MALE'|'FEMALE';
export type Status  = 'ACTIVE'|'INACTIVE';
export type RoleKey = 'ROLE_USER'|'ROLE_MODERATOR'|'ROLE_ADMIN';

export interface RoleDto {
  name: RoleKey;
}

export interface UserInfoDto {
  status?: Status | null;
  deleteDate?: string | null;
  adminUser?: boolean | null;
  emailPecVerified?: boolean | null;
  temporalPassword?: boolean | null;
}

export interface AddressDto {
  country?: string | null;
  state?: string | null;
  addressLine?: string | null;
  zipCode?: string | null;
}

export interface AgentDto {
  userId: string;
  username: string;
  fullName: string;
  email?: string | null;
  emailPec?: string | null;
  gender?: Gender | null;

  roles: RoleDto[];

  dateOfBirth?: string | null;
  lastLogin?: string | null;
  createdAt?: string | null;
  active?: boolean | null;

  userInfo?: UserInfoDto | null;
  userAddress?: AddressDto | null;
}
