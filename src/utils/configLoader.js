import meldConfig from '../models/meld/config.json';
import meldModel from '../models/meld/model.py?raw';
import score2Config from '../models/score2/config.json';
import score2Model from '../models/score2/model.py?raw';

const models = {
    [meldConfig.id]: {
        config: meldConfig,
        code: meldModel
    },
    [score2Config.id]: {
        config: score2Config,
        code: score2Model
    }
};

export function getAvailableModels() {
    return Object.values(models).map(m => ({
        id: m.config.id,
        title: m.config.title
    }));
}

export function getModel(id) {
    return models[id];
}
