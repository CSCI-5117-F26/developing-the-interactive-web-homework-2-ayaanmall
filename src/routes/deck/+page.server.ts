import { error } from '@sveltejs/kit'
import type { PageServerLoad } from './$types'
import {db, EJSON} from '#lib/mongo_db.js'

export const load: PageServerLoad = async ({}) => {
    const cards = await db.collection("cards").find();
    return {decks:EJSON.serialize(await cards.toArray())};
};