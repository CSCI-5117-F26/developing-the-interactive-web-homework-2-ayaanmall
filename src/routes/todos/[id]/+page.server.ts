import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo_db.js'

export const load: PageServerLoad = async ({ locals, params }) => {
    

    const user = locals.user;
    console.log("user", user)
    if (!locals.user) {
		redirect(302, '/login');
	}

    try {
        const { deck_id } = params
        const bson_id = EJSON.deserialize({$oid:deck_id})
        const task = await db.collection("tasks").findOne({_id:bson_id, user: locals.user.id}) //all decks
        if (task) {
            return {deck:EJSON.serialize(task)}
        } else {
            error(404, 'Not found');
        }
    } catch {
        error(404, 'Not found');
    }
};