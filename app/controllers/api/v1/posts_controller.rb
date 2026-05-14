class Api::V1::PostsController < ApplicationController
  before_action :authenticate_user!

  def index
    render json: { posts: current_user.posts }
  end

  def create
    post = Post.new(
      user_id: current_user.id,
      title: params[:title],
      body: params[:body]
    )

    if post.save
      render json: { post: post }
    else
      render json: {
        errors: post.errors.full_messages,
        status: :unprocessable_entity
      }
    end
  end

  def show
    post = current_user.posts.find(params[:id])

    render json: { post: post }
  end

  def destroy
    post = current_user.posts.find(params[:id])

    post.destroy

    head :no_content
  end

  private

  def post_params
    params.require(:post).permit(:title, :body, :id)
  end
end
