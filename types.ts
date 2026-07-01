// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image/file metafield shape
export interface CosmicFile {
  url: string;
  imgix_url: string;
}

// Select value literals matching content model
export type PlayerRank = 'Player' | 'VIP' | 'Moderator' | 'Admin' | 'Owner';
export type PassType = 'Cosmetic' | 'Boost' | 'Access' | 'Currency';
export type CommandRank = 'Moderator' | 'Admin' | 'Owner';
export type CommandCategory = 'Moderation' | 'Utility' | 'Economy' | 'Fun' | 'Server';

// Player object type
export interface Player extends CosmicObject {
  type: 'players';
  metadata: {
    username?: string;
    roblox_user_id?: string;
    avatar?: CosmicFile;
    rank?: PlayerRank | string;
    banned?: boolean;
    ban_reason?: string;
    coins?: number;
    join_date?: string;
  };
}

// Game Pass object type
export interface GamePass extends CosmicObject {
  type: 'game-passes';
  metadata: {
    name?: string;
    description?: string;
    icon?: CosmicFile;
    price_robux?: number;
    pass_type?: PassType | string;
    active?: boolean;
  };
}

// Admin Command object type
export interface AdminCommand extends CosmicObject {
  type: 'admin-commands';
  metadata: {
    command_name?: string;
    syntax?: string;
    description?: string;
    required_rank?: CommandRank | string;
    category?: CommandCategory | string;
  };
}

// Cosmic API response shape
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isPlayer(obj: CosmicObject): obj is Player {
  return obj.type === 'players';
}

export function isGamePass(obj: CosmicObject): obj is GamePass {
  return obj.type === 'game-passes';
}

export function isAdminCommand(obj: CosmicObject): obj is AdminCommand {
  return obj.type === 'admin-commands';
}