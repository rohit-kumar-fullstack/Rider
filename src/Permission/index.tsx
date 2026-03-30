import {
  check,
  request,
  RESULTS,
  PermissionStatus,
  openSettings,
  PERMISSIONS,
  Permission,
} from 'react-native-permissions';
import { Platform } from 'react-native';

// Normalize permission for platform
const normalizePermission = (perm: string): Permission => {
  return Platform.select({
    ios: (PERMISSIONS.IOS as Record<string, string>)[perm] || perm,
    android: (PERMISSIONS.ANDROID as Record<string, string>)[perm] || perm,
    default: perm,
  })! as Permission;
};

// Generic permission requester
export const requestSinglePermission = async (
  permission: string,
): Promise<boolean> => {
  const normalized = normalizePermission(permission);

  const status: PermissionStatus = await check(normalized);

  if (status === RESULTS.GRANTED) {
    console.log(` ${permission} already granted.`);
    return true;
  }

  if (status === RESULTS.BLOCKED) {
    console.log(`${permission} is blocked. Prompt user to go to settings.`);
    openSettings();
    return false;
  }

  if (status === RESULTS.DENIED || status === RESULTS.LIMITED) {
    const result: PermissionStatus = await request(normalized);
    if (result === RESULTS.GRANTED) {
      return true;
    } else {
      return false;
    }
  }

  return false;
};



export const isAnyPermissionGranted = async (permissions: Permission[],): Promise<boolean> => {
  for (const permission of permissions) {
    const result = await check(permission);

    if (result === RESULTS.GRANTED) {
      return true;
    }
  }

  return false;
};

export async function checkPermission(permission: any) {
  try {
    const result = await check(permission);
    return result === RESULTS.GRANTED;
  } catch (error) {
    console.warn('Permission check error:', error);
    return false;
  }
}
