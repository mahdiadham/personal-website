import { CHANGE_FIELD, RESET } from "../actions/ContactFormActions";

const initialFormData = {
    name: "",
    subject: "",
    email: "",
    message: ""
};

const ContactFormReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_FIELD: {
            return {
                ...state,
                [action.field]: action.payload
            }
        }
        case RESET: {
            return initialFormData;
        }
        default: {
            return state;
        }
    }
}

export {
    ContactFormReducer,
    initialFormData
};