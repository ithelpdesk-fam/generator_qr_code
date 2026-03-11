import { Preferences } from "@capacitor/preferences";

export interface UserData {
  employee_id: string;
  employee_name: string;
  position: string;
  employee_section: string;
}

const USER_STORAGE_KEY = "user_data";

export const UserService = {
  async saveUser(user: UserData): Promise<void> {
    await Preferences.set({
      key: USER_STORAGE_KEY,
      value: JSON.stringify(user),
    });
  },

  async getUser(): Promise<UserData | null> {
    const output = await Preferences.get({ key: USER_STORAGE_KEY });
    if (output.value) {
      return JSON.parse(output.value) as UserData;
    }
    return null;
  },

  async clearUser(): Promise<void> {
    await Preferences.remove({ key: USER_STORAGE_KEY });
  },

  async hasUser(): Promise<boolean> {
    const user = await this.getUser();
    return user !== null;
  },
};
