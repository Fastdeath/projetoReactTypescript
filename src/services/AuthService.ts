import { supabase } from '@/lib/supabase';

export interface User {
  user_id?: string;
  name: string;
  email: string;
  password: string;
  phone_number?: string;
  registration_date?: string;
  is_active?: boolean;
}

export const authService = {
  // Registrar novo usuário
  async signUp(name: string, email: string, password: string, phone_number?: string): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      // Verificar se email já existe
      const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (existingUser) {
        return {
          success: false,
          message: 'Este email já está registrado'
        };
      }

      // Inserir novo usuário
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            name,
            email,
            password, // Sem criptografia, conforme solicitado
            phone_number: phone_number || null,
            is_active: true
          }
        ])
        .select()
        .single();

      if (error) {
        console.error('Erro ao criar usuário:', error);
        return {
          success: false,
          message: 'Erro ao criar conta. Tente novamente.'
        };
      }

      return {
        success: true,
        message: 'Conta criada com sucesso!',
        user: data
      };
    } catch (error) {
      console.error('Erro no signup:', error);
      return {
        success: false,
        message: 'Erro ao criar conta. Tente novamente.'
      };
    }
  },

  // Fazer login
  async signIn(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      // Buscar usuário por email
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (error || !data) {
        return {
          success: false,
          message: 'Email ou senha incorretos'
        };
      }

      // Verificar se usuário está ativo
      if (!data.is_active) {
        return {
          success: false,
          message: 'Sua conta foi desativada'
        };
      }

      // Verificar senha (sem criptografia)
      if (data.password !== password) {
        return {
          success: false,
          message: 'Email ou senha incorretos'
        };
      }

      return {
        success: true,
        message: 'Login realizado com sucesso!',
        user: data
      };
    } catch (error) {
      console.error('Erro no signin:', error);
      return {
        success: false,
        message: 'Erro ao fazer login. Tente novamente.'
      };
    }
  },

  // Buscar usuário por email
  async getUserByEmail(email: string): Promise<User | null> {
    try {
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      return data || null;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      return null;
    }
  },

  // Atualizar perfil do usuário
  async updateUser(user_id: string, updates: Partial<User>): Promise<{ success: boolean; user?: User }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('user_id', user_id)
        .select()
        .single();

      if (error) {
        console.error('Erro ao atualizar usuário:', error);
        return { success: false };
      }

      return {
        success: true,
        user: data
      };
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      return { success: false };
    }
  },

  // Deletar usuário
  async deleteUser(user_id: string): Promise<{ success: boolean }> {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('user_id', user_id);

      if (error) {
        console.error('Erro ao deletar usuário:', error);
        return { success: false };
      }

      return { success: true };
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      return { success: false };
    }
  }
};