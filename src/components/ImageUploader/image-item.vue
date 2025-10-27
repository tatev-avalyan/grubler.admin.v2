<template>
  <div class="iu-drop" @drop="drop" @dragover="allowDrop">
    <div
      ref="itemmmm"
      :class="
        `iu-image-card ${single ? '' : 'iu-drag'} ${
          value.isPrimary ? 'primary' : ''
        }`
      "
      draggable="true"
      @drag="dragStart"
    >
      <img
        :src="
          value.src ? value.src : 'https://api.grubler.com/' + value.thumbnail
        "
        alt=""
        class="iu-image-item"
      />

      <div class="iu-image-actions">
        <button
          v-if="!value.isPrimary && !single"
          @click="$emit('primary', value.id)"
        >
          Set primary
        </button>
        <button @click="remove">Remove</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ImageItem",
  props: {
    value: {
      type: Object,
      default() {
        return {
          src: ""
        };
      }
    },
    single: {
      type: Boolean
    }
  },
  data() {
    return {
      images: []
    };
  },
  methods: {
    remove() {
      this.$emit("remove", this.value.id);
    },
    dragStart() {
      this.$emit("dragstart", this.value.id);
    },
    drop() {
      this.$emit("drop", this.value.id);
    },
    allowDrop(event) {
      event.preventDefault();
    }
  }
};
</script>

<style>
.iu-image-card *::selection {
  background: transparent;
}

.iu-drop {
  width: 200px;
  min-width: 200px;
  margin: 0.5rem;
}

.iu-image-card {
  width: 100%;
  height: 200px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 10px 3px #ccc;
  box-sizing: border-box;
  transition: all 0.3s;
}

.iu-drag {
  cursor: move;
}

.iu-image-card.primary {
  transform: scale(1.05);
  box-shadow: 0 0 15px 3px #ccc;
}

.iu-image-actions {
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  transition: opacity 0.3s;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.iu-image-actions button {
  width: 80%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid #fff;
  border-radius: 0.3rem;
  color: #fff;
  margin: 0.5rem;
  padding: 0.3rem;
  cursor: pointer;
  transition: all 0.3s;
}

.iu-image-actions button:hover {
  background: rgba(255, 255, 255, 0.3);
}

.iu-image-card:hover .iu-image-actions {
  opacity: 1;
}

.iu-image-item {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
</style>
