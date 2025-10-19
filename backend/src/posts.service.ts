import { Injectable } from '@nestjs/common';
import { DbService } from './db.service';

@Injectable()
export class PostsService {
    constructor(private readonly db: DbService) { }

    async getAllPosts() {
        return this.db.query('SELECT * FROM "Post"');
    }

    async createPost(title: string, content: string) {
        return this.db.query('INSERT INTO "Post" (title, content) VALUES ($1, $2) RETURNING *', [title, content]);
    }
}
