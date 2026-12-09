import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo_db.js'
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const PUT: RequestHandler = async({request, locals}) => {
	if (!locals.user) {
		throw error(401, 'Unauthorized');
	}
    
    let data = await request.json();
    data = EJSON.deserialize(data)
    console.log("new category recived from user");
    console.log(data)

    const result = await db.collection('categories').insertOne({
    title: data.body.title,
    user_id: locals.user.id
    });

    console.log(result);
}