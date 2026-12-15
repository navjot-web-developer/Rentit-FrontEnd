import axios from 'axios'

import {ADMIN_BASE_URL,MANAGE_RENTERS, MANAGE_BUYERS} from '../endpoints'

export const rentersAll = async (data)=>{

    const response = await axios.post(ADMIN_BASE_URL+MANAGE_RENTERS, data)

    return response.data

}

export const buyersAll = async (data)=>{

    const response = await axios.post(ADMIN_BASE_URL+MANAGE_BUYERS, data)

    return response.data

}