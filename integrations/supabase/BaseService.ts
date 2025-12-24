import type { SupabaseClient } from '@supabase/supabase-js'

export class BaseService<T extends { id: string }> {
  protected client: SupabaseClient
  protected tableName: string

  constructor(client: SupabaseClient, tableName: string) {
    this.client = client
    this.tableName = tableName
  }

  async getAll(
    filters?: Record<string, unknown>,
    orderBy?: { column: string; ascending?: boolean },
  ): Promise<T[]> {
    try {
      let query = this.client.from(this.tableName).select('*')

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value)
        })
      }

      if (orderBy) {
        query = query.order(orderBy.column, {
          ascending: orderBy.ascending ?? false,
        })
      }

      const { data, error } = await query

      if (error) {
        console.error(`Error fetching ${this.tableName}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error(`Error in getAll ${this.tableName}:`, error)
      return []
    }
  }

  async getById(id: string): Promise<T | null> {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error(`Error fetching ${this.tableName} by id:`, error)
        return null
      }

      return data
    } catch (error) {
      console.error(`Error in getById ${this.tableName}:`, error)
      return null
    }
  }

  async create(data: Partial<T>): Promise<T | null> {
    try {
      const { data: created, error } = await this.client
        .from(this.tableName)
        .insert(data)
        .select()
        .single()

      if (error) {
        console.error(`Error creating ${this.tableName}:`, error)
        return null
      }

      return created
    } catch (error) {
      console.error(`Error in create ${this.tableName}:`, error)
      return null
    }
  }

  async update(id: string, updates: Partial<T>): Promise<T | null> {
    try {
      const { data, error } = await this.client
        .from(this.tableName)
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`Error updating ${this.tableName}:`, error)
        return null
      }

      return data
    } catch (error) {
      console.error(`Error in update ${this.tableName}:`, error)
      return null
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const { error } = await this.client
        .from(this.tableName)
        .delete()
        .eq('id', id)

      if (error) {
        console.error(`Error deleting ${this.tableName}:`, error)
        return false
      }

      return true
    } catch (error) {
      console.error(`Error in delete ${this.tableName}:`, error)
      return false
    }
  }
}

