class Api::V1::CurrentUserController < ApplicationController
  before_action :authenticate_user!

  def index
    render json: {
      authenticated: true,
      user: {
        id: current_user.id,
        email: current_user.email
      }
    }
  end
end
