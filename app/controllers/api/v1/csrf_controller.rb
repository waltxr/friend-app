class Api::V1::CsrfController < ApplicationController
  def index
    render json: {
      csrfToken: form_authenticity_token
    }
  end
end
