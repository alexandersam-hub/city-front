import {URLS} from "../config";

class SupportService{
    getUrlByEntityName(entityName){
        switch(entityName){
            case "game":
                return URLS.URL_GAMES
            case "level":
                return URLS.URL_LEVEL
            case "task":
                return URLS.URL_TASK
            case "additional_task":
                return URLS.URL_ADDITIONAL_TASK
            case "log_game":
                return URLS.URL_LOG_GAME
            default:
                return ""
        }
    }
}

const supportService = new SupportService()

export default supportService